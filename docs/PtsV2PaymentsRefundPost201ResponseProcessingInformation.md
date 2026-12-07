# CyberSource.PtsV2PaymentsRefundPost201ResponseProcessingInformation

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**enhancedDataEnabled** | **Boolean** | The possible values for the reply field are: - `true` : the airline data was included in the request to the processor. - `false` : the airline data was not included in the request to the processor.  Returned by authorization, capture, or credit services.  | [optional] 
**fastRefund** | **Boolean** | Indicates whether the refund was processed through the fast refund flow or the standard settlement flow.  Applicable to follow-on refunds for merchants in India that use VPC processors.  Possible values: - `true`: The refund was processed as a fast refund. - `false`: The refund was processed as a standard batch file refund.  | [optional] 


