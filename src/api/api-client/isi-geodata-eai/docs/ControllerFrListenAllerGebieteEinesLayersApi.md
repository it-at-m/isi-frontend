# ControllerFrListenAllerGebieteEinesLayersApi

All URIs are relative to *http://localhost:8085*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**getAlleGrundschulsprengel**](ControllerFrListenAllerGebieteEinesLayersApi.md#getallegrundschulsprengel) | **GET** /liste/grundschulsprengel | Holt alle Grundschulsprengel ohne Geometrie, sortiert nach Schulnummer. |
| [**getAlleKitaplanungsbereiche**](ControllerFrListenAllerGebieteEinesLayersApi.md#getallekitaplanungsbereiche) | **GET** /liste/kitaplanungsbereiche | Holt alle Kitaplanungsbereiche ohne Geometrie, sortiert nach Nummer. |



## getAlleGrundschulsprengel

> Array&lt;GrundschulsprengelDto&gt; getAlleGrundschulsprengel()

Holt alle Grundschulsprengel ohne Geometrie, sortiert nach Schulnummer.

### Example

```ts
import {
  Configuration,
  ControllerFrListenAllerGebieteEinesLayersApi,
} from '';
import type { GetAlleGrundschulsprengelRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new ControllerFrListenAllerGebieteEinesLayersApi();

  try {
    const data = await api.getAlleGrundschulsprengel();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**Array&lt;GrundschulsprengelDto&gt;**](GrundschulsprengelDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `*/*`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Grundschulsprengel erfolgreich abgefragt. |  -  |
| **500** | Bei der Erstellung oder Durchführung des Requests ist ein Fehler aufgetreten. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getAlleKitaplanungsbereiche

> Array&lt;KitaplanungsbereichDto&gt; getAlleKitaplanungsbereiche()

Holt alle Kitaplanungsbereiche ohne Geometrie, sortiert nach Nummer.

### Example

```ts
import {
  Configuration,
  ControllerFrListenAllerGebieteEinesLayersApi,
} from '';
import type { GetAlleKitaplanungsbereicheRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new ControllerFrListenAllerGebieteEinesLayersApi();

  try {
    const data = await api.getAlleKitaplanungsbereiche();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

[**Array&lt;KitaplanungsbereichDto&gt;**](KitaplanungsbereichDto.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `*/*`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Kitaplanungsbereiche erfolgreich abgefragt. |  -  |
| **500** | Bei der Erstellung oder Durchführung des Requests ist ein Fehler aufgetreten. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

