# CyberSource.Iccv1autofillConsumer

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**consumerId** | **String** | (Required) Reference identifier of the consumer. | 
**emailAddress** | **String** | (Conditional) Consumer email address. At least one of emailAddress or mobileNumber must be provided when the consumer is being enrolled. | [optional] 
**mobileNumber** | [**Iccv1autofillConsumerMobileNumber**](Iccv1autofillConsumerMobileNumber.md) |  | [optional] 
**countryCode** | **String** | (Optional) ISO 3166-1 alpha-2 consumer country code. | [optional] 
**languageCode** | **String** | (Optional) ISO 639-1 consumer language code. | [optional] 
**consumerIdentities** | [**[Iccv1tokensConsumerIdentity]**](Iccv1tokensConsumerIdentity.md) | (Optional) Consumer identities (one or more), used to identify the consumer during enrollment. | [optional] 


