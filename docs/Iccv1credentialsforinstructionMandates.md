# CyberSource.Iccv1credentialsforinstructionMandates

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**mandateId** | **String** | (Required) Unique identifier for this mandate within this request. Generate a new mandateId for each new or changed mandate; do not reuse one. | 
**preferredMerchantName** | **String** | (Optional) User merchant preference. | [optional] 
**merchantCategory** | **String** | (Optional) Merchant category description. | [optional] 
**declineThreshold** | [**Iccv1instructionsDeclineThreshold**](Iccv1instructionsDeclineThreshold.md) |  | 
**recurringPaymentInformation** | [**Iccv1instructionsRecurringPaymentInformation**](Iccv1instructionsRecurringPaymentInformation.md) |  | [optional] 
**effectiveUntilTime** | **String** | (Required) UTC time in Unix epoch seconds, maximum 12 characters. The maximum allowed duration varies by region.   Must be a future time. If it is in the past, the request is rejected with HTTP 400 and the message \"effectiveUntilTime must be a future time\"; send a future value and retry.  | 
**quantity** | **String** | (Optional) Quantity of the product. | [optional] 


