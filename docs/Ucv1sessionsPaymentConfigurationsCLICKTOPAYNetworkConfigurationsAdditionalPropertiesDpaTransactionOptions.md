# CyberSource.Ucv1sessionsPaymentConfigurationsCLICKTOPAYNetworkConfigurationsAdditionalPropertiesDpaTransactionOptions

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**acquirerBIN** | **String** | Acquirer BIN to use for Click to Pay authentication on this network for this transaction, taking precedence over the value in the merchant's profile. Must be exactly 6 numeric digits.<br><br>  Optional field. Required if acquirerMerchantId is sent for the same network.  | [optional] 
**acquirerMerchantId** | **String** | Acquirer-assigned merchant ID to use for Click to Pay authentication on this network for this transaction. Maximum of 35 characters.<br><br>  Optional field. Required if acquirerBIN is sent for the same network.  | [optional] 


