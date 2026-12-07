# CyberSource.CredentialsForInstructionResponse200

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**clientCorrelationId** | **String** | Client Correlation Id used during the tokenization or during FIDO assertion. | 
**instructionId** | **String** | Unique instruction identifier. | 
**status** | **String** | Status of the request. Always COMPLETED for this endpoint.   Possible values:   - `COMPLETED`  | [optional] 
**signedPayload** | **String** | Signed payload containing the payment credentials. A JWS-signed payload, or an encrypted-and-signed JWE when the merchant has an encryption key configured and encryptionOverride was not set to true. | [optional] 
**network** | **String** | Card network of the credential. | [optional] 
**panLastFour** | **String** | Last four digits of the card number. | [optional] 
**panExpirationMonth** | **String** | Card expiration month, 2 digits. | [optional] 
**panExpirationYear** | **String** | Card expiration year, 4 digits. | [optional] 
**paymentAccountReference** | **String** | Payment Account Reference, returned when available. | [optional] 


