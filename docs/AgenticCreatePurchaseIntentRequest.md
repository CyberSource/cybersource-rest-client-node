# CyberSource.AgenticCreatePurchaseIntentRequest

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**clientCorrelationId** | **String** | (Required) Client Correlation Id used during the tokenization or during FIDO assertion. You may reuse a value, but if you do, use the same value consistently across all associated ICC calls. | 
**paymentInformation** | [**Iccv1tokensPaymentInformation**](Iccv1tokensPaymentInformation.md) |  | 
**deviceInformation** | [**Iccv1tokensDeviceInformation**](Iccv1tokensDeviceInformation.md) |  | 
**assuranceData** | [**[Iccv1tokensAssuranceData]**](Iccv1tokensAssuranceData.md) | (Required) At least one entry must be provided. Your integration must populate these values; they are not populated automatically (for example, by the payment iframe). A FIDO (Passkey) assertion is valid for 8 minutes. If it has expired, re-authenticate the consumer with Passkey to obtain a new assertion before calling this operation.  | 
**mandates** | [**[Iccv1instructionsMandates]**](Iccv1instructionsMandates.md) | (Required) Mandate data. | 
**buyerInformation** | [**Iccv1tokensBuyerInformation**](Iccv1tokensBuyerInformation.md) |  | [optional] 
**consumer** | [**Iccv1autofillConsumer**](Iccv1autofillConsumer.md) |  | [optional] 
**isRecurring** | **Boolean** | (Optional) Indicates whether the transaction is recurring. Default value is false. | [optional] 
**consumerPrompt** | **String** | (Optional) Recap - A summary or condensed version of user prompts that leads to the purchase. | [optional] 


