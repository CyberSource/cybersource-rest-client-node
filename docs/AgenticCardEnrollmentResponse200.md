# CyberSource.AgenticCardEnrollmentResponse200

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**clientCorrelationId** | **String** | Client Correlation Id used during the tokenization or during FIDO assertion. | 
**status** | **String** | Enrollment status.   Possible values:   - `ACTIVE` - enrollment completed. The card is ready to use as a payment reference in subsequent requests.  | [optional] 
**tokenizedCardId** | **String** | Resolved tokenizedCardId when the enroll request used paymentInformation.transientToken. Not present when the request used another payment reference. Use this value as paymentInformation.tokenizedCard.id in subsequent purchase-intent and credential operations. | [optional] 


