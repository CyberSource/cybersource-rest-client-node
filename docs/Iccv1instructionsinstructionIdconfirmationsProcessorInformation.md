# CyberSource.Iccv1instructionsinstructionIdconfirmationsProcessorInformation

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**dynamicDataId** | **String** | (Optional) A unique reference ID that represents the dynamic data associated with a transaction. Ignored for purchase intents created with Credentials for instruction. | [optional] 
**transactionType** | **String** | (Conditional) Type of payment transaction. Required for other purchase intents; ignored for purchase intents created with Credentials for instruction. Purchase intents created with Credentials for instruction are those whose instruction was created by /icc/v1/credentials-for-instruction (the VIC V2 bundle API), which has no transaction type.   Possible values:   - 'PURCHASE'   - 'AUTHORIZATION'   - 'CAPTURE'   - 'REFUND'   - 'REVERSAL'   - 'VERIFICATION'   - 'CHARGEBACK'   - 'FRAUD'  | [optional] 
**transactionStatus** | **String** | (Required) Status of payment transaction   Possible values:   - 'APPROVED'   - 'DECLINED'   - 'PENDING'   - 'ERROR'   - 'CANCELLED'    For purchase intents created with Credentials for instruction, only `APPROVED`, `DECLINED`, and `CANCELLED` are accepted.  | 
**responseCode** | **String** | (Optional) 2 Digit Response code sent directly from the payment processor. Ignored for purchase intents created with Credentials for instruction. | [optional] 
**transactionTimestamp** | **String** | (Required) Date and time of the transaction (UTC time in Epoch format) | 
**approvalCode** | **String** | (Optional) Authorization code. Returned when the processor returns this value. Ignored for purchase intents created with Credentials for instruction. | [optional] 
**retrievalReferenceNumber** | **String** | (Optional) Unique number to identify the transaction. It is used with other data elements to identify and track all messages related to a transaction. Ignored for purchase intents created with Credentials for instruction. | [optional] 
**systemTraceAuditNumber** | **String** | (Optional) System Trace Audit Number. Audit number assigned by the payment network. Ignored for purchase intents created with Credentials for instruction. | [optional] 
**acquirerReferenceNumber** | **String** | (Optional) Acquirer Reference Number. Reference number assigned by the acquirer. Ignored for purchase intents created with Credentials for instruction. | [optional] 
**amountDetail** | [**IccAmountDetail**](IccAmountDetail.md) |  | [optional] 
**entryMode** | **String** | (Optional) Method of entering payment card information   Possible values:     - 'EMV'   - 'CONTACTLESS'   - 'MANUAL'   - 'ECOMMERCE'   - 'WALLET'    Ignored for purchase intents created with Credentials for instruction.  | [optional] 
**paymentInstrument** | [**IccPaymentInstrument**](IccPaymentInstrument.md) |  | [optional] 


