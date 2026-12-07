# CyberSource.Iccv1tokensEnrollDeviceInformation

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**userAgent** | **String** | (Conditional) Base64 Encoded userAgent string of the connecting client application, with no padding.   User agent string of the connecting client application.   Maximum length: 2048 characters.   Conditionality:   - Required for browsers - Optional for non-browsers  | [optional] 
**applicationName** | **String** | (Required) Name of the calling client or integration application — not necessarily the merchant name. | 
**fingerprintSessionId** | **String** | (Optional) Device Fingerprinting Session identifier. | [optional] 
**country** | **String** | (Optional) ISO 3166-1 alpha-2 country code. The country where the Consumer is accessing the service from. | [optional] 
**deviceData** | [**Iccv1tokensDeviceInformationDeviceData**](Iccv1tokensDeviceInformationDeviceData.md) |  | 
**ipAddress** | **String** | (Required) IP address of the consumer's device. Both IPv4 (for example, 192.168.0.100) and IPv6 (for example, 2001:db8::1) addresses are supported. | 
**clientDeviceId** | **String** | (Optional) Unique identifier of the consumer's device. | [optional] 


