# CyberSource.Ptsv2paymentsidrefundsProcessingInformationRefundOptions

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**reason** | **String** | The reason for the refund. | [optional] 
**reconciliationIdAlternate** | **String** | Alternative reference number that can be up to 12 characters in length. If this field is used, it overrides any data added to the ccCaptureService_reconciliationID field. You can use this value to reconcile Cybersource reports with processor reports. | [optional] 
**skipFastRefund** | **Boolean** | Indicates whether to skip fast refund processing for this refund request.  Applicable to follow-on refunds for merchants in India that use VPC processors.  Possible values: - `true`: Process the refund as a standard batch file refund. - `false`: Process the refund as a fast refund.  | [optional] 


