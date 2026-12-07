# CyberSource.AgenticCredentialsForInstructionRequest

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**clientCorrelationId** | **String** | (Required) Client Correlation Id used during the tokenization or during FIDO assertion. You may reuse a value, but if you do, use the same value consistently across all associated ICC calls. | 
**paymentInformation** | [**Iccv1tokensPaymentInformation**](Iccv1tokensPaymentInformation.md) |  | 
**deviceInformation** | [**Iccv1tokensDeviceInformation**](Iccv1tokensDeviceInformation.md) |  | 
**billTo** | [**Iccv1credentialsforinstructionBillTo**](Iccv1credentialsforinstructionBillTo.md) |  | 
**buyerInformation** | [**Iccv1credentialsforinstructionBuyerInformation**](Iccv1credentialsforinstructionBuyerInformation.md) |  | 
**consumerIdentities** | [**[Iccv1tokensConsumerIdentity]**](Iccv1tokensConsumerIdentity.md) | (Required) Consumer identities used to identify the consumer. When the consumer is not yet enrolled, include a USER_NAME identity and at least one EMAIL_ADDRESS or MOBILE_PHONE_NUMBER identity.  | 
**assuranceData** | [**[Iccv1credentialsforinstructionAssuranceData]**](Iccv1credentialsforinstructionAssuranceData.md) | (Required) Identity verification details proving the consumer or device has been authenticated before the payment operation. At least one entry must be provided. | 
**consentData** | [**[Iccv1tokensConsentData]**](Iccv1tokensConsentData.md) | (Optional) Consent data. | [optional] 
**mandates** | [**[Iccv1credentialsforinstructionMandates]**](Iccv1credentialsforinstructionMandates.md) | (Required) The consumer's spending authorizations available for this request. Each transactionData entry references exactly one of these by mandateId. | 
**isRecurring** | **Boolean** | (Optional) Indicates whether the transaction is recurring. Default value is false. | [optional] 
**purchaseType** | **String** | (Optional) The kind of purchase this request represents.   Possible values:   - `PURCHASE_HITL` - a human is in the loop and actively approving this purchase.   - `PURCHASE_AUTONOMOUS` (Default) - the agent is making this purchase autonomously on the consumer's behalf.   - `PURCHASE_RECURRING` - this purchase is part of a recurring series; use with mandates whose recurringPaymentInformation is set.  | [optional] 
**transactionData** | [**[Iccv1credentialsforinstructionTransactionData]**](Iccv1credentialsforinstructionTransactionData.md) | (Required) Transaction data for this request. Exactly one entry is accepted; sending more than one is rejected with HTTP 400. | 
**agent** | [**Iccv1credentialsforinstructionAgent1**](Iccv1credentialsforinstructionAgent1.md) |  | 


