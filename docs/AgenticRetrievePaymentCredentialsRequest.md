# CyberSource.AgenticRetrievePaymentCredentialsRequest

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**clientCorrelationId** | **String** | (Required) Client Correlation Id used during the tokenization or during FIDO assertion. You may reuse a value, but if you do, use the same value consistently across all associated ICC calls. | 
**paymentInformation** | [**Iccv1tokensPaymentInformation**](Iccv1tokensPaymentInformation.md) |  | 
**transactionData** | [**[Iccv1instructionsinstructionIdcredentialsTransactionData]**](Iccv1instructionsinstructionIdcredentialsTransactionData.md) | (Required) List of transaction data.   For purchase intents created with Credentials for instruction, exactly one entry is accepted; sending more than one is rejected with HTTP 400.  | 
**agent** | [**Iccv1credentialsforinstructionAgent**](Iccv1credentialsforinstructionAgent.md) |  | [optional] 


