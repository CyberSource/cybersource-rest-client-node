# CyberSource.Iccv1instructionsinstructionIdcredentialsPaymentOptions

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**dpaDynamicDataTtlMinutes** | **String** | (Optional) Requested \"Time to Live\" (expiry period) of the Dynamic Data, specified in minutes. Ignored for purchase intents created with Credentials for instruction. | [optional] 
**dynamicDataType** | **String** | (Optional) Type of Dynamic Data required in the payload   Possible values:     - `TAVV`   - `DAVV`   - `NONE`    For purchase intents created with Credentials for instruction, this field also accepts `CARD_APPLICATION_CRYPTOGRAM_SHORT_FORM` (equivalent to `TAVV`) and `DYNAMIC_CARD_SECURITY_CODE` (equivalent to `DAVV`).  | [optional] 


