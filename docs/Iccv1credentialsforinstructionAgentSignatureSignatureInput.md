# CyberSource.Iccv1credentialsforinstructionAgentSignatureSignatureInput

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**created** | **String** | (Required) UTC Unix epoch seconds when the signature was generated. | 
**keyId** | **String** | (Required) Identity of the public key used to verify the signature. | 
**alg** | **String** | (Required) Algorithm used to generate or verify the signature.   Possible values:   - `Ed25519`   - `RS256`   - `ES256`  | 
**expires** | **String** | (Required) UTC Unix epoch seconds after which the signature is no longer valid. | 
**nonce** | **String** | (Required) A value unique per request, used to prevent replay. | 
**tag** | **String** | (Required) Signature purpose. Use the value documented on the operation you are calling.   Possible values:   - `credential-request`   - `confirmation-request`   - `cancel-request`  | 


