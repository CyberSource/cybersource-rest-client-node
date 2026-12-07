# CyberSource.AutofillCredentialsResponse200

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**clientCorrelationId** | **String** | Client Correlation Id used during the tokenization or during FIDO assertion. | 
**instructionId** | **String** | Transaction identifier. | [optional] 
**status** | **String** | Status of the request. Always `COMPLETED` for the Autofill endpoint. Possible values:   - `COMPLETED`  | [optional] 
**signedPayload** | **String** | Signed payload containing the payment credentials. | [optional] 


