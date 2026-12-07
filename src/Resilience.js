'use strict';

function resilienceError(name, code, message) {
  var error = new Error(message);
  error.name = name;
  error.code = code;
  return error;
}

function Resilience(settings) {
  this.maxConcurrentRequests = settings.maxConcurrentRequests;
  this.failureThreshold = settings.circuitBreakerFailureThreshold;
  this.openDuration = settings.circuitBreakerDurationMs;
  this.active = 0;
  this.failures = 0;
  this.state = 'closed';
  this.openUntil = 0;
  this.probeActive = false;
  this.generation = 0;
}

Resilience.prototype.begin = function() {
  var self = this;
  var probe = false;
  if (this.failureThreshold && this.state !== 'closed') {
    if (this.state === 'open' && Date.now() >= this.openUntil) {
      this.state = 'half-open';
      this.generation++;
    }
    if (this.state === 'open' || this.probeActive) {
      throw resilienceError('SdkCircuitOpenError', 'SDK_CIRCUIT_OPEN',
        'Request rejected because the SDK circuit breaker is open.');
    }
    probe = true;
  }
  if (this.maxConcurrentRequests && this.active >= this.maxConcurrentRequests) {
    throw resilienceError('SdkBulkheadRejectedError', 'SDK_BULKHEAD_REJECTED',
      'Request rejected because the SDK concurrency limit was reached.');
  }
  this.active++;
  if (probe) this.probeActive = true;
  var generation = this.generation;
  var completed = false;

  function finish(outcome) {
    if (completed) return;
    completed = true;
    self.active--;
    if (!self.failureThreshold || generation !== self.generation) return;

    if (probe) {
      self.probeActive = false;
      if (outcome === 'neutral') return;
      if (outcome === 'success') {
        self.state = 'closed';
        self.failures = 0;
        self.generation++;
        return;
      }
    } else if (outcome === 'success') {
      self.failures = 0;
      return;
    } else if (outcome === 'neutral') {
      return;
    } else if (++self.failures < self.failureThreshold) {
      return;
    }

    self.state = 'open';
    self.openUntil = Date.now() + self.openDuration;
    self.failures = 0;
    self.generation++;
  }

  return {
    success: function() { finish('success'); },
    failure: function() { finish('failure'); },
    neutral: function() { finish('neutral'); }
  };
};

module.exports = Resilience;
