# CyberSource.Iccv1instructionsinstructionIdconfirmationsOrderInformation

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**orderId** | **String** | (Optional) Unique identifier for the order. Ignored for purchase intents created with Credentials for instruction. | [optional] 
**orderStatus** | **String** | (Optional) Status of the order. Ignored for purchase intents created with Credentials for instruction. | [optional] 
**orderDate** | **String** | (Optional) Order date (UTC time in Epoch format). Ignored for purchase intents created with Credentials for instruction. | [optional] 
**expectedDeliveryDate** | **String** | (Optional) Expected delivery date for the order (UTC time in Epoch format). Ignored for purchase intents created with Credentials for instruction. | [optional] 
**amountDetail** | [**IccAmountDetail**](IccAmountDetail.md) |  | 
**shipTo** | [**Iccv1instructionsinstructionIdcredentialsOrderInformationShipTo**](Iccv1instructionsinstructionIdcredentialsOrderInformationShipTo.md) |  | [optional] 
**shippingDetails** | [**IccShippingDetails**](IccShippingDetails.md) |  | [optional] 
**trackingId** | **String** | (Optional) Tracking ID for the shipment. Ignored for purchase intents created with Credentials for instruction. | [optional] 
**carrier** | **String** | (Optional) Shipping carrier or provider. Ignored for purchase intents created with Credentials for instruction. | [optional] 
**lineItems** | [**[Iccv1instructionsinstructionIdcredentialsOrderInformationLineItems]**](Iccv1instructionsinstructionIdcredentialsOrderInformationLineItems.md) | (Optional) Ignored for purchase intents created with Credentials for instruction. | [optional] 


