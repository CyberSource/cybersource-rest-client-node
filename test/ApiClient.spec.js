'use strict';

var expect = require('chai').expect;
var sinon = require('sinon');
var axios = require('axios');
var http = require('http');
var fs = require('fs');
var PassThrough = require('stream').PassThrough;
var ApiClient = require('../src/ApiClient');
var MLEUtility = require('../src/authentication/util/MLEUtility');
var MerchantConfig = require('../src/authentication/core/MerchantConfig');
var Logger = require('../src/authentication/logging/Logger');
var Resilience = require('../src/Resilience');

describe('ApiClient', function() {
  var apiClient;
  var server;

  function callApi(callback) {
    return apiClient.callApi('/test', 'GET', {}, {}, {}, {}, undefined,
      [], [], [], 'Object', false, callback);
  }

  function settings(overrides) {
    return Object.assign({
      maxConcurrentRequests: 0,
      circuitBreakerFailureThreshold: 0,
      circuitBreakerDurationMs: 30000
    }, overrides);
  }

  function callWithResult() {
    var handle;
    var result = new Promise(function(resolve) {
      handle = callApi(function(error, data, response) {
        resolve({ error: error, data: data, response: response });
      });
    });
    return { handle: handle, result: result };
  }

  beforeEach(function() {
    apiClient = new ApiClient();
    apiClient.merchantConfig = {
      getUseProxy: sinon.stub().returns(false),
      getProxyAddress: sinon.stub().returns(null),
      getProxyPort: sinon.stub().returns(null),
      getProxyUser: sinon.stub().returns(null),
      getProxyPassword: sinon.stub().returns(null),
      getEnableClientCert: sinon.stub().returns(false),
      getSslCaCert: sinon.stub().returns(null),
      getDisableSSLVerification: sinon.stub().returns(false),
      getMaxIdleSockets: sinon.stub().returns(100),
      getFreeSocketTimeout: sinon.stub().returns(60000),
      getAuthenticationType: sinon.stub().returns('http_signature'),
      getDefaultHeaders: sinon.stub().returns({}),
      getClientCertDir: sinon.stub().returns(''),
      getSSLClientCert: sinon.stub().returns(''),
      getPrivateKey: sinon.stub().returns(''),
      setRequestTarget: sinon.stub(),
      setRequestJsonData: sinon.stub(),
      setRequestHost: sinon.stub(),
      setRequestType: sinon.stub()
    };
    apiClient.logger = { warn: sinon.stub(), debug: sinon.stub(), info: sinon.stub(), error: sinon.stub() };
    apiClient.constants = {
      GET: 'GET', POST: 'POST', PATCH: 'PATCH', PUT: 'PUT', MUTUAL_AUTH: 'mutual_auth'
    };
    apiClient.callAuthenticationHeader = sinon.stub().returns({});
    apiClient.deserialize = sinon.stub().returns({});
    apiClient.translateResponse = sinon.stub().returns({});
    apiClient.buildUrl = sinon.stub().returns('http://test.example.com/test');
    apiClient.buildRequestTarget = sinon.stub().returns('/test');
    apiClient.jsonPreferredMime = sinon.stub().returns('application/json');
    apiClient.paramToString = sinon.stub().returnsArg(0);
  });

  afterEach(function(done) {
    sinon.restore();
    if (server) {
      server.close(done);
      server = null;
    } else {
      done();
    }
  });

  it('applies the default and custom timeouts alongside a signal', function() {
    var stub = sinon.stub(axios, 'request').returns(new Promise(function() {}));
    expect(apiClient.timeout).to.equal(10000);
    var first = callApi(function() {});
    apiClient.timeout = 20000;
    var second = callApi(function() {});
    expect(stub.firstCall.args[0].timeout).to.equal(10000);
    expect(stub.secondCall.args[0].timeout).to.equal(20000);
    expect(stub.firstCall.args[0].signal).to.equal(first.signal);
    expect(stub.secondCall.args[0].signal).to.equal(second.signal);
    expect(first.signal).not.to.equal(second.signal);
    expect(stub.firstCall.args[0]).not.to.have.property('cancelToken');
    first.cancel();
    expect(first.signal.aborted).to.be.true;
    expect(second.signal.aborted).to.be.false;
  });

  ['text/csv', 'application/xml'].forEach(function(accept) {
    it('uses a 30-second timeout for ' + accept + ' downloads', async function() {
      apiClient.timeout = 20000;
      apiClient.jsonPreferredMime.returns(accept);
      apiClient.downloadFilePath = 'unused';
      var timeoutError = new axios.AxiosError('timeout of 30000ms exceeded', 'ECONNABORTED');
      var request = sinon.stub(axios, 'request').rejects(timeoutError);
      var createWriteStream = sinon.stub(fs, 'createWriteStream');

      var result = await callWithResult().result;

      expect(request.calledOnce).to.be.true;
      expect(request.firstCall.args[0].responseType).to.equal('stream');
      expect(request.firstCall.args[0].timeout).to.equal(30000);
      expect(result.error).to.equal(timeoutError);
      expect(result.data).to.equal(null);
      expect(createWriteStream.called).to.be.false;
    });
  });

  it('uses the compatibility controller when the global is unavailable', function() {
    var stub = sinon.stub(axios, 'request').returns(new Promise(function() {}));
    var original = global.AbortController;
    try {
      global.AbortController = undefined;
      var handle = callApi(function() {});
      handle.cancel();
      expect(stub.firstCall.args[0].signal.aborted).to.be.true;
    } finally {
      global.AbortController = original;
    }
  });

  [
    { name: 'request', download: false },
    { name: 'download', download: true },
    { name: 'request with the compatibility controller', polyfill: true }
  ].forEach(function(testCase) {
    it('aborts an in-flight ' + testCase.name + ' using Axios', function(done) {
      var handle;
      var closed = false;
      var callbackCalled = false;
      function finish() {
        if (closed && callbackCalled) done();
      }
      server = http.createServer(function(req, res) {
        res.on('close', function() {
          closed = true;
          finish();
        });
        handle.cancel(testCase.polyfill ? undefined : 'merchant deadline');
        handle.cancel('ignored second reason');
      });
      server.listen(0, '127.0.0.1', function() {
        apiClient.basePath = 'http://127.0.0.1:' + server.address().port;
        if (testCase.download) {
          apiClient.jsonPreferredMime.returns('text/csv');
          apiClient.downloadFilePath = 'unused';
          sinon.stub(fs, 'createWriteStream').returns(new PassThrough());
        }
        var original = global.AbortController;
        try {
          if (testCase.polyfill) global.AbortController = undefined;
          handle = callApi(function(error, data) {
            try {
              expect(axios.isCancel(error)).to.be.true;
              expect(error.message).to.equal(testCase.polyfill ? 'canceled' : 'merchant deadline');
              expect(data).to.equal(null);
              expect(handle.signal.aborted).to.be.true;
              callbackCalled = true;
              finish();
            } catch (err) {
              done(err);
            }
          });
        } finally {
          global.AbortController = original;
        }
      });
    });
  });

  it('stops a download after its response headers arrive', function(done) {
    var handle;
    var stream = new PassThrough();
    var callbackCount = 0;
    apiClient.resilience = new Resilience(settings({ maxConcurrentRequests: 1 }));
    apiClient.jsonPreferredMime.returns('text/csv');
    apiClient.downloadFilePath = 'unused';
    sinon.stub(fs, 'createWriteStream').returns(stream);
    server = http.createServer(function(req, res) {
      res.writeHead(200, { 'Content-Type': 'text/csv' });
      res.write('partial data');
    });
    server.listen(0, '127.0.0.1', function() {
      apiClient.basePath = 'http://127.0.0.1:' + server.address().port;
      handle = callApi(function(error) {
        callbackCount++;
        if (error) return done(error);
        expect(apiClient.resilience.active).to.equal(1);
        stream.on('close', function() {
          try {
            expect(handle.signal.aborted).to.be.true;
            expect(callbackCount).to.equal(1);
            expect(apiClient.logger.error.called).to.be.false;
            expect(apiClient.resilience.active).to.equal(0);
            done();
          } catch (err) {
            done(err);
          }
        });
        callWithResult().result.then(function(result) {
          expect(result.error.code).to.equal('SDK_BULKHEAD_REJECTED');
          handle.cancel('merchant deadline');
        }).catch(done);
      });
    });
  });

  it('validates and applies opt-in configuration per client', function() {
    sinon.stub(MerchantConfig.prototype, 'defaultPropValues');
    sinon.stub(MerchantConfig.prototype, 'setResponseMlePrivateKey');
    sinon.stub(Logger, 'getLogger').returns(apiClient.logger);

    expect(new MerchantConfig({ logConfiguration: {} }).getResilienceSettings()).to.deep.equal(settings());
    [
      { maxConcurrentRequests: -1 },
      { maxConcurrentRequests: '2' },
      { circuitBreakerFailureThreshold: 1.5 },
      { circuitBreakerDurationMs: 0 }
    ].forEach(function(config) {
      config.logConfiguration = {};
      expect(function() { return new MerchantConfig(config); }).to.throw(RangeError);
    });

    apiClient.setConfiguration(Object.assign({ logConfiguration: {} },
      settings({ maxConcurrentRequests: 2, circuitBreakerFailureThreshold: 3 })));
    expect(apiClient.resilience.maxConcurrentRequests).to.equal(2);
    expect(apiClient.resilience.failureThreshold).to.equal(3);
    var other = new ApiClient();
    other.setConfiguration(Object.assign({ logConfiguration: {} }, settings({ maxConcurrentRequests: 1 })));
    expect(other.resilience).not.to.equal(apiClient.resilience);
  });

  it('rejects excess calls and releases their slot after cancellation', async function() {
    apiClient.resilience = new Resilience(settings({ maxConcurrentRequests: 1 }));
    var stub = sinon.stub(axios, 'request').callsFake(function(config) {
      return new Promise(function(resolve, reject) {
        config.signal.addEventListener('abort', function() {
          reject(new axios.CanceledError('canceled'));
        });
      });
    });

    var first = callWithResult();
    var second = callWithResult();
    expect((await second.result).error.code).to.equal('SDK_BULKHEAD_REJECTED');
    expect(stub.callCount).to.equal(1);
    first.handle.cancel();
    expect(axios.isCancel((await first.result).error)).to.be.true;
    var third = callWithResult();
    expect(stub.callCount).to.equal(2);
    third.handle.cancel();
    await third.result;
  });

  it('enforces a limit configured through the public client configuration', async function() {
    sinon.stub(Logger, 'getLogger').returns(apiClient.logger);
    apiClient.setConfiguration({
      authenticationType: 'http_signature',
      merchantID: 'test',
      merchantKeyId: 'test',
      merchantsecretKey: 'test',
      runEnvironment: 'example.test',
      logConfiguration: { enableLog: false },
      maxConcurrentRequests: 1
    });
    sinon.stub(axios, 'request').callsFake(function(config) {
      return new Promise(function(resolve, reject) {
        config.signal.addEventListener('abort', function() {
          reject(new axios.CanceledError('canceled'));
        });
      });
    });
    var first = callWithResult();
    expect((await callWithResult().result).error.code).to.equal('SDK_BULKHEAD_REJECTED');
    first.handle.cancel();
    await first.result;
  });

  it('does not open a download file when the bulkhead rejects the request', async function() {
    apiClient.resilience = new Resilience(settings({ maxConcurrentRequests: 1 }));
    sinon.stub(axios, 'request').callsFake(function(config) {
      return new Promise(function(resolve, reject) {
        config.signal.addEventListener('abort', function() {
          reject(new axios.CanceledError('canceled'));
        });
      });
    });
    var file = sinon.stub(fs, 'createWriteStream');
    var first = callWithResult();
    apiClient.jsonPreferredMime.returns('text/csv');
    var second = callWithResult();
    expect((await second.result).error.code).to.equal('SDK_BULKHEAD_REJECTED');
    expect(file.called).to.be.false;
    first.handle.cancel();
    await first.result;
  });

  it('releases the download slot and reports file stream errors', function(done) {
    var stream = new PassThrough();
    apiClient.resilience = new Resilience(settings({ maxConcurrentRequests: 1, circuitBreakerFailureThreshold: 1 }));
    apiClient.jsonPreferredMime.returns('text/csv');
    apiClient.downloadFilePath = 'unused';
    sinon.stub(fs, 'createWriteStream').returns(stream);
    server = http.createServer(function(req, res) {
      res.writeHead(200, { 'Content-Type': 'text/csv' });
      res.write('partial data');
    });
    server.listen(0, '127.0.0.1', function() {
      apiClient.basePath = 'http://127.0.0.1:' + server.address().port;
      callApi(function(error) {
        if (error) return done(error);
        stream.on('close', function() {
          try {
            expect(apiClient.resilience.active).to.equal(0);
            expect(apiClient.resilience.state).to.equal('closed');
            expect(apiClient.logger.error.calledOnce).to.be.true;
            done();
          } catch (err) {
            done(err);
          }
        });
        stream.destroy(new Error('disk error'));
      });
    });
  });

  it('releases the download slot when the file finishes', function(done) {
    var stream = new PassThrough();
    apiClient.resilience = new Resilience(settings({ maxConcurrentRequests: 1 }));
    apiClient.jsonPreferredMime.returns('text/csv');
    apiClient.downloadFilePath = 'unused';
    sinon.stub(fs, 'createWriteStream').returns(stream);
    stream.on('finish', function() {
      setImmediate(function() {
        try {
          expect(apiClient.resilience.active).to.equal(0);
          done();
        } catch (error) {
          done(error);
        }
      });
    });
    server = http.createServer(function(req, res) {
      res.setHeader('Connection', 'close');
      res.end('complete');
    });
    server.listen(0, '127.0.0.1', function() {
      apiClient.basePath = 'http://127.0.0.1:' + server.address().port;
      callApi(function(error) {
        if (error) done(error);
      });
    });
  });

  it('opens the breaker if a download connection fails mid-stream', function(done) {
    var stream = new PassThrough();
    var serverResponse;
    apiClient.resilience = new Resilience(settings({ maxConcurrentRequests: 1, circuitBreakerFailureThreshold: 1 }));
    apiClient.jsonPreferredMime.returns('text/csv');
    apiClient.downloadFilePath = 'unused';
    sinon.stub(fs, 'createWriteStream').returns(stream);
    server = http.createServer(function(req, res) {
      serverResponse = res;
      res.writeHead(200, { 'Content-Type': 'text/csv' });
      res.write('partial');
    });
    server.listen(0, '127.0.0.1', function() {
      apiClient.basePath = 'http://127.0.0.1:' + server.address().port;
      callApi(function(error) {
        if (error) return done(error);
        stream.on('close', function() {
          try {
            expect(apiClient.resilience.active).to.equal(0);
            expect(apiClient.resilience.state).to.equal('open');
            expect(apiClient.logger.error.called).to.be.true;
            done();
          } catch (err) {
            done(err);
          }
        });
        serverResponse.destroy();
      });
    });
  });

  it('opens on transport errors but not HTTP responses or caller cancellation', async function() {
    apiClient.resilience = new Resilience(settings({ circuitBreakerFailureThreshold: 2 }));
    var clock = sinon.stub(Date, 'now').returns(1000);
    var stub = sinon.stub(axios, 'request');
    function transportError() {
      return new axios.AxiosError('connection failed', 'ECONNRESET', {}, {});
    }
    stub.onCall(0).rejects(new axios.AxiosError('timeout', 'ECONNABORTED'));
    stub.onCall(1).rejects(new axios.CanceledError('canceled'));
    stub.onCall(2).rejects(transportError());
    await callWithResult().result;
    await callWithResult().result;
    await callWithResult().result;
    expect((await callWithResult().result).error.code).to.equal('SDK_CIRCUIT_OPEN');
    expect(stub.callCount).to.equal(3);

    clock.returns(31000);
    stub.onCall(3).rejects(new axios.AxiosError('server error', 'ERR_BAD_RESPONSE', {}, {}, {
      status: 500, config: { method: 'get', baseURL: '', url: '' }, data: {}, headers: {}
    }));
    sinon.stub(MLEUtility, 'checkAndDecryptEncryptedResponse').resolves({});
    await callWithResult().result;
    stub.onCall(4).rejects(transportError());
    await callWithResult().result;
    expect(apiClient.resilience.state).to.equal('closed');
  });

  it('fails fast and recovers after a real connection failure', function(done) {
    var requests = 0;
    var clock = sinon.stub(Date, 'now').returns(1000);
    apiClient.resilience = new Resilience(settings({ circuitBreakerFailureThreshold: 1 }));
    sinon.stub(MLEUtility, 'checkAndDecryptEncryptedResponse').resolves('{}');
    server = http.createServer(function(req, res) {
      requests++;
      if (requests === 1) {
        req.socket.destroy();
      } else {
        res.setHeader('Connection', 'close');
        res.end('{}');
      }
    });
    server.listen(0, '127.0.0.1', async function() {
      apiClient.basePath = 'http://127.0.0.1:' + server.address().port;
      try {
        expect((await callWithResult().result).error.code).to.equal('ECONNRESET');
        expect((await callWithResult().result).error.code).to.equal('SDK_CIRCUIT_OPEN');
        expect(requests).to.equal(1);
        clock.returns(31000);
        expect((await callWithResult().result).error).to.equal(null);
        expect(requests).to.equal(2);
        done();
      } catch (error) {
        done(error);
      }
    });
  });

  it('permits one recovery probe and ignores stale completions', function() {
    var clock = sinon.stub(Date, 'now').returns(1000);
    var resilience = new Resilience(settings({ circuitBreakerFailureThreshold: 1 }));
    var stale = resilience.begin();
    resilience.begin().failure();
    stale.success();
    expect(function() { resilience.begin(); }).to.throw().with.property('code', 'SDK_CIRCUIT_OPEN');
    clock.returns(31000);
    var probe = resilience.begin();
    expect(function() { resilience.begin(); }).to.throw().with.property('code', 'SDK_CIRCUIT_OPEN');
    probe.neutral();
    resilience.begin().failure();
    expect(function() { resilience.begin(); }).to.throw().with.property('code', 'SDK_CIRCUIT_OPEN');
    clock.returns(61000);
    resilience.begin().success();
    resilience.begin().success();
    expect(resilience.state).to.equal('closed');
    expect(resilience.active).to.equal(0);
  });

  it('resets consecutive failures on a successful transport response', function() {
    var resilience = new Resilience(settings({ circuitBreakerFailureThreshold: 2 }));
    resilience.begin().failure();
    resilience.begin().success();
    resilience.begin().failure();
    expect(resilience.state).to.equal('closed');
    resilience.begin().failure();
    expect(resilience.state).to.equal('open');
  });

  it('maintains the callback-based success API', function(done) {
    sinon.stub(axios, 'request').resolves({ status: 200, data: '{}', headers: {} });
    sinon.stub(MLEUtility, 'checkAndDecryptEncryptedResponse').resolves('{}');
    callApi(function(error, data, response) {
      try {
        expect(error).to.equal(null);
        expect(data).to.deep.equal({});
        expect(response).to.deep.equal({});
        done();
      } catch (err) {
        done(err);
      }
    });
  });
});
