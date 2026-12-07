# CyberSource.AgenticRetrievePaymentCredentialsResponse200TransactionResponseComplete

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**clientCorrelationId** | **String** | Client Correlation Id used during the tokenization or during FIDO assertion. | 
**instructionId** | **String** | Instruction identifier. | 
**status** | **String** | Status of the Retrieve Payment Credentials request.   Possible values:   - `COMPLETED` - the signed payload is present and ready for use by the merchant's payment processor.  | [optional] 
**signedPayload** | **String** | Signed payload containing the payment credentials. | [optional] 
**network** | **String** | Card network of the credential. Returned for purchase intents created with Credentials for instruction. | [optional] 
**panLastFour** | **String** | Last four digits of the card number. Returned for purchase intents created with Credentials for instruction. | [optional] 
**panExpirationMonth** | **String** | Card expiration month, 2 digits. Returned for purchase intents created with Credentials for instruction. | [optional] 
**panExpirationYear** | **String** | Card expiration year, 4 digits. Returned for purchase intents created with Credentials for instruction. | [optional] 
**paymentAccountReference** | **String** | Payment Account Reference, returned when available, for purchase intents created with Credentials for instruction. | [optional] 


