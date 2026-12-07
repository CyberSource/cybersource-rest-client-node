# CyberSource.AgenticCardEnrollmentRequest

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**clientCorrelationId** | **String** | (Required) Client Correlation Id used during the tokenization or during FIDO assertion. You may reuse a value, but if you do, use the same value consistently across all associated ICC calls. | 
**deviceInformation** | [**Iccv1tokensEnrollDeviceInformation**](Iccv1tokensEnrollDeviceInformation.md) |  | 
**buyerInformation** | [**Iccv1tokensBuyerInformation**](Iccv1tokensBuyerInformation.md) |  | 
**billTo** | [**Iccv1tokensBillTo**](Iccv1tokensBillTo.md) |  | 
**consumerIdentity** | [**Iccv1tokensConsumerIdentity**](Iccv1tokensConsumerIdentity.md) |  | 
**paymentInformation** | [**Iccv1tokensEnrollPaymentInformation**](Iccv1tokensEnrollPaymentInformation.md) |  | 
**enrollmentReferenceData** | [**Iccv1tokensEnrollmentReferenceData**](Iccv1tokensEnrollmentReferenceData.md) |  | 
**assuranceData** | [**[Iccv1tokensAssuranceData]**](Iccv1tokensAssuranceData.md) | (Optional) Assurance data. | [optional] 
**consentData** | [**[Iccv1tokensConsentData]**](Iccv1tokensConsentData.md) | (Optional) Consent data. | [optional] 


