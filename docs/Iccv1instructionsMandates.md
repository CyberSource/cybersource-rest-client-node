# CyberSource.Iccv1instructionsMandates

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**mandateId** | **String** | (Required) Unique identifier with in the context of a purchase-intent for the mandate.   Assigned by Partner. Id shall not be reused when a mandate is updated/deleted.   The service does not check for reuse, so your integration must generate a new mandateId for each new or changed mandate.  | 
**preferredMerchantName** | **String** | (Optional) User merchant preference. | [optional] 
**merchantCategory** | **String** | (Optional) Merchant category Description. | [optional] 
**merchantCategoryCode** | **String** | (Optional) Merchant category Code. Once it is checked, it has to be valid merchant category code. Ex:\" 5311\" | [optional] 
**declineThreshold** | [**Iccv1instructionsDeclineThreshold**](Iccv1instructionsDeclineThreshold.md) |  | 
**recurringPaymentInformation** | [**Iccv1instructionsRecurringPaymentInformation**](Iccv1instructionsRecurringPaymentInformation.md) |  | [optional] 
**effectiveUntilTime** | **String** | (Required) UTC time in Unix epoch seconds, maximum 12 characters. The maximum allowed duration varies by region.   Must be a future time when you initiate or update a purchase intent. If it is in the past, the request is rejected with HTTP 400 and the message \"effectiveUntilTime must be a future time\"; send a future value and retry.   Once this time passes, retrieving payment credentials for the purchase intent returns a DECLINED status; create a new purchase intent.  | 
**quantity** | **String** | (Optional) Quantity of the product. | [optional] 
**description** | **String** | (Required) Description of the product. | 


