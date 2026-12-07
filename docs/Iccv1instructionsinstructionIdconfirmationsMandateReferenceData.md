# CyberSource.Iccv1instructionsinstructionIdconfirmationsMandateReferenceData

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**mandateId** | **String** | (Required) Unique mandate identifier associated with the transaction. | 
**status** | **String** | (Required) Current status of the mandate.   For purchase intents created with Credentials for instruction, possible values:   - `ACTIVE`   - `COMPLETED` - set this when transactionStatus is APPROVED and the mandate is fulfilled.  For other purchase intents, possible values:   - `INPROGRESS`   - `PENDING`   - `FAILED`   - `ONHOLD`   - `COMPLETED`   - `CANCELED`  | 


