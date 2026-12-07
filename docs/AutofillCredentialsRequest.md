# CyberSource.AutofillCredentialsRequest

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**clientCorrelationId** | **String** | (Required) Client Correlation Id used during the tokenization or during FIDO assertion. You may reuse a value, but if you do, use the same value consistently across all associated ICC calls. | 
**agentId** | **String** | (Optional) Visa agent identifier, the agent's 11-digit Token Requestor ID. When omitted, the Token Requestor ID configured for your client is used. If you are using an open-source agent (OSA), set agentId to 11111111111. | [optional] 
**paymentInformation** | [**Iccv1tokensPaymentInformation**](Iccv1tokensPaymentInformation.md) |  | [optional] 
**deviceInformation** | [**Iccv1tokensDeviceInformation**](Iccv1tokensDeviceInformation.md) |  | 
**buyerInformation** | [**Iccv1tokensBuyerInformation**](Iccv1tokensBuyerInformation.md) |  | [optional] 
**consumer** | [**Iccv1autofillConsumer**](Iccv1autofillConsumer.md) |  | [optional] 
**tokenizedCard** | [**IccTokenizedCard**](IccTokenizedCard.md) |  | [optional] 
**assuranceData** | [**[Iccv1tokensAssuranceData]**](Iccv1tokensAssuranceData.md) | (Required) Assurance data. | 
**transactionData** | [**Iccv1autofillTransactionData**](Iccv1autofillTransactionData.md) |  | 


