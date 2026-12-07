# CyberSource.Ucv1sessionsPaymentConfigurationsCLICKTOPAYAuthenticationPreferences

## Properties
Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**payloadRequested** | **String** | Controls whether Click to Pay authentication is performed for this transaction. This is for the use case of Click to Pay performing Authentication only and has no linkage to Payer Authentication or using consumerAuthentication within Unified Checkout Complete Mandate.<br><br>  This is a transaction-level setting, not per network.<br><br>  Possible values: - AUTHENTICATED: Click to Pay authentication is processed. Any acquirer overrides in networkConfigurations are applied for the relevant network. - NON_AUTHENTICATED: Click to Pay will not perform Authentication on this transaction. If this value is set but consumerAuthentication=3DS is passed, consumerAuthentication will still be processed on this request. Please note that Acquirer override values cannot be sent with this value; the request is rejected with an error.<br><br>  Optional field.  | [optional] 


