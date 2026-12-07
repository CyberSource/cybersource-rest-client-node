# CyberSource.Iccv1instructionsinstructionIdconfirmationsConfirmationData

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**clientReferenceInformation** | [**Iccv1instructionsinstructionIdcredentialsClientReferenceInformation**](Iccv1instructionsinstructionIdcredentialsClientReferenceInformation.md) |  | 
**mandateReferenceData** | [**[Iccv1instructionsinstructionIdconfirmationsMandateReferenceData]**](Iccv1instructionsinstructionIdconfirmationsMandateReferenceData.md) | (Conditional) Required with exactly one entry for purchase intents created with Credentials for instruction; optional for other purchase intents.  | [optional] 
**encryptedPurchaseData** | **String** | (Optional) For purchase intents created with Credentials for instruction only. Order and shipping data in JWE form; decrypted only in the event of a dispute. Optional even for the VIC V2 bundle API, where the instruction was created by /icc/v1/credentials-for-instruction; send it when you want the order and shipping details kept on record for dispute resolution. | [optional] 
**orderInformation** | [**Iccv1instructionsinstructionIdconfirmationsOrderInformation**](Iccv1instructionsinstructionIdconfirmationsOrderInformation.md) |  | [optional] 
**merchantInformation** | [**Iccv1instructionsinstructionIdconfirmationsMerchantInformation**](Iccv1instructionsinstructionIdconfirmationsMerchantInformation.md) |  | [optional] 
**processorInformation** | [**Iccv1instructionsinstructionIdconfirmationsProcessorInformation**](Iccv1instructionsinstructionIdconfirmationsProcessorInformation.md) |  | 


