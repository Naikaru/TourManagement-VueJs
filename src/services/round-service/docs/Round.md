# Round


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** | Identifiant de la tournée | [default to undefined]
**name** | **string** | Nom de la tournée | [default to undefined]
**driver_name** | **string** | Nom du chauffeur | [optional] [default to undefined]
**vehicle_name** | **string** | Nom du véhicule | [optional] [default to undefined]
**duration_s** | **number** | Durée de la tournée en secondes | [optional] [default to undefined]
**distance_m** | **number** | Distance parcourue par la tournée en mètres | [optional] [default to undefined]
**comment** | **string** | Commentaires de fin de tournée | [default to undefined]

## Example

```typescript
import { Round } from './api';

const instance: Round = {
    id,
    name,
    driver_name,
    vehicle_name,
    duration_s,
    distance_m,
    comment,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
