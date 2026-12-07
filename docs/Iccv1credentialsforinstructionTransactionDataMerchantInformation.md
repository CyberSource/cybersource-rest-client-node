# CyberSource.Iccv1credentialsforinstructionTransactionDataMerchantInformation

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**merchantId** | **String** | (Optional) Identifier of the merchant, when known. | [optional] 
**merchantName** | **String** | (Required) Merchant name. Required for the Network's system to facilitate authentication. Maximum length 40 characters. There is no separate merchantDescriptor.name field — provide the merchant name only here. | 
**merchantDescriptor** | [**IccMerchantDescriptor**](IccMerchantDescriptor.md) |  | 
**domainName** | **String** | (Optional) Merchant's top-level domain. | [optional] 
**language** | **String** | (Optional) Merchant's preferred locale. For example [\"en_US\",\"fr_CA\"] — [ISO 639-1 code] [ISO 3166-1 alpha-2 country code]. | [optional] 


