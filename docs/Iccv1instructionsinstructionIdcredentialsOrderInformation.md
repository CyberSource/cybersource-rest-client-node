# CyberSource.Iccv1instructionsinstructionIdcredentialsOrderInformation

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**amountDetail** | [**IccAmountDetail**](IccAmountDetail.md) |  | 
**shipTo** | [**Iccv1instructionsinstructionIdcredentialsOrderInformationShipTo**](Iccv1instructionsinstructionIdcredentialsOrderInformationShipTo.md) |  | [optional] 
**lineItems** | [**[Iccv1instructionsinstructionIdcredentialsTransactionDataOrderInformationLineItems]**](Iccv1instructionsinstructionIdcredentialsTransactionDataOrderInformationLineItems.md) | (Optional) Ignored for purchase intents created with Credentials for instruction. | [optional] 
**deliveryMethod** | **String** | (Conditional) An indication of the manner in which the purchased goods are to be delivered   Possible values:     - `NO_DELIVERY`   - `ADDRESS_BILLING`   - `ADDRESS_ON_FILE`   - `ADDRESS_OTHER`   - `PICKUP`   - `ELECTRONIC`  | [optional] 


