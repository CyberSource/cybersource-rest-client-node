# CyberSource.AgenticCancelPurchaseIntentRequest

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**clientCorrelationId** | **String** | (Required) Client Correlation Id used during the tokenization or during FIDO assertion. You may reuse a value, but if you do, use the same value consistently across all associated ICC calls. | 
**paymentInformation** | [**Iccv1tokensPaymentInformation**](Iccv1tokensPaymentInformation.md) |  | 
**deviceInformation** | [**Iccv1tokensDeviceInformation**](Iccv1tokensDeviceInformation.md) |  | 
**assuranceData** | [**[Iccv1tokensAssuranceData]**](Iccv1tokensAssuranceData.md) | (Required) Assurance data.   Not used for purchase intents created with Credentials for instruction, though it is still required; populate it the same way you would for other purchase intents.  | 
**agent** | [**Iccv1credentialsforinstructionAgent**](Iccv1credentialsforinstructionAgent.md) |  | [optional] 


