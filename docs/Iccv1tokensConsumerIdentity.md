# CyberSource.Iccv1tokensConsumerIdentity

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**identityType** | **String** | (Required) Type of Consumer Identity transmitted or collected.   Possible values:     - `EMAIL_ADDRESS`   - `MOBILE_PHONE_NUMBER`   - `USER_NAME`  | 
**identityValue** | **String** | (Required) Consumer Identity value that corresponds to the Consumer Identity Type. | 
**identityProvider** | **String** | (Optional) Identity provider of the Consumer Identity.   Possible values:     - `VISA`   - `PARTNER` (Default)  | [optional] 
**identityProviderUrl** | **String** | (Optional) Domain Name/URL(iss) of the Identity provider of the Consumer Identity. | [optional] 


