# CyberSource.IccTransactionResponsePendingEvents

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**clientCorrelationId** | **String** | Client Correlation Id used during the tokenization or during FIDO assertion. | 
**instructionId** | **String** | Transaction identifier. | 
**status** | **String** | Status of the Retrieve Payment Credentials request. No signedPayload is included for any of these values. When pendingEvents is present, it lists what is outstanding; a DECLINED response may contain only clientCorrelationId, instructionId, and status.   Possible values:   - `PENDING` - complete the listed pendingEvents, or re-validate the credential and authentication data (for example, a stale or invalid FIDO value), then call this operation again.   - `EXPIRED` - the purchase intent can no longer be used to retrieve credentials. Create a new purchase intent.   - `CANCELLED` - the purchase intent can no longer be used to retrieve credentials. Create a new purchase intent.   - `DECLINED` - the credential request was declined. If the requested amount exceeds the mandate's declineThreshold, reduce the amount below the threshold or create a new purchase intent with a higher threshold. If the mandate's effectiveUntilTime has passed, create a new purchase intent. A DECLINED outcome may alternatively be returned as an error response whose error.reason indicates the decline.  | [optional] 
**pendingEvents** | **[String]** | Set of pending events. | [optional] 


