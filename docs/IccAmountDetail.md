# CyberSource.IccAmountDetail

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**totalAmount** | **String** | (Required) The final amount that the customer needs to pay or paid. | 
**currency** | **String** | (Conditional) ISO 4217 currency code. Currency in which the transactionAmount, subTotal, tax, Shipping& handling or discount amount is expressed. Conditionality - Required when either transactionAmount, subTotal, tax, Shipping& handling or discount amount is present.  | 
**subTotalAmount** | **String** | (Optional) The total transaction amount before any taxes or discounts are applied. | [optional] 
**discountAmount** | **String** | (Optional) The total discount amount applied to the transaction. | [optional] 
**shippingAmount** | **String** | (Optional) The total shipping and handling cost(amount) applied to the transaction. | [optional] 
**handlingAmount** | **String** | (Optional) The total shipping and handling cost(amount) applied to the transaction. | [optional] 


