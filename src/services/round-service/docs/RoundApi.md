# RoundApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**roundGet**](#roundget) | **GET** /round/ | Round Get|
|[**roundIdGet**](#roundidget) | **GET** /round/{id} | Round Id Get|
|[**roundIdTrackGet**](#roundidtrackget) | **GET** /round/{id}/track | Round Id Track Get|

# **roundGet**
> Array<RoundSummary> roundGet()


### Example

```typescript
import {
    RoundApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new RoundApi(configuration);

const { status, data } = await apiInstance.roundGet();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<RoundSummary>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Ok |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **roundIdGet**
> Round roundIdGet()


### Example

```typescript
import {
    RoundApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new RoundApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.roundIdGet(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**Round**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json, text/plain


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Ok |  -  |
|**404** | Not Found |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **roundIdTrackGet**
> string roundIdTrackGet()


### Example

```typescript
import {
    RoundApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new RoundApi(configuration);

let id: string; // (default to undefined)

const { status, data } = await apiInstance.roundIdTrackGet(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**string**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/x-google-polyline; precision=6, text/plain


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Ok |  -  |
|**404** | Not Found |  -  |
|**400** | Bad Request |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

