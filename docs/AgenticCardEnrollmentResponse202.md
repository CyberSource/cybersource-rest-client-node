# CyberSource.AgenticCardEnrollmentResponse202

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**clientCorrelationId** | **String** | Client Correlation Id used during the tokenization or during FIDO assertion. | 
**status** | **String** | Enrollment status.   Possible values:   - `PENDING` - enrollment is not yet complete. Complete the authentication flow indicated by `pendingEvents` (for example, a Passkey assertion) to finish enrollment.   - `EXPIRED` - the enrollment attempt is no longer usable. Re-enroll the card.   - `CANCELLED` - the enrollment attempt was cancelled. Re-enroll the card.  | [optional] 
**tokenizedCardId** | **String** | Resolved tokenizedCardId when the enroll request used paymentInformation.transientToken. Not present when the request used another payment reference. Use this value as paymentInformation.tokenizedCard.id in subsequent purchase-intent and credential operations. | [optional] 
**pendingEvents** | **[String]** | Set of events that are pending completion.   Possible values:   - `PENDING_CARDHOLDER_AUTHENTICATION` - complete cardholder authentication (for example, a Passkey assertion) to finish enrollment.  | [optional] 


