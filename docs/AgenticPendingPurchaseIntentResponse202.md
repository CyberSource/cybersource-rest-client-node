# CyberSource.AgenticPendingPurchaseIntentResponse202

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**clientCorrelationId** | **String** | Client Correlation Id used during the tokenization or during FIDO assertion. | 
**instructionId** | **String** | Unique instruction identifier. | [optional] 
**status** | **String** | Purchase status.   Possible values:   - `PENDING` - authentication or another listed pending event must be completed before the intent can proceed.   - `INPROGRESS` - the intent is still being processed. Obtain the current state by calling Retrieve payment credentials; there is no separate status-check operation.   - `ACTIVE` - the purchase intent is active and can be used.   - `COMPLETED` - the purchase intent has been fulfilled. Do not submit further transactions against it.   - `EXPIRED` - the intent is no longer usable. Create a new purchase intent.   - `CANCELLED` - the purchase intent was cancelled. Create a new purchase intent if the consumer still wants to make the purchase.  | [optional] 
**pendingEvents** | **[String]** | List of pending events. | [optional] 


