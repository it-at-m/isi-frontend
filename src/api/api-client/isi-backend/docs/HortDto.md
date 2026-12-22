
# HortDto


## Properties

Name | Type
------------ | -------------
`einrichtungstraeger` | string
`fertigstellungsmonat` | number
`sobonRelevant` | [UncertainBoolean](UncertainBoolean.md)
`muenchnerKitafoerderung` | boolean
`regionalhort` | boolean
`integrationseinrichtung` | boolean
`nameTraeger` | string
`gesamtplaetzeNachBE` | number
`hortplaetzeNachBE` | number
`belegungHortplaetze` | number
`ueberregionaleHortplaetze` | number
`sollBelegungHortplaetzeKePlus` | number
`sollBelegungHortplaetze` | number
`integrationsplaetzeHortKePlus` | number
`integrationsplaetzeHort` | number
`belegungIntegrationsplaetzeHort` | number
`linkKePlus` | string
`verteilungGrundschulsprengel` | [Array&lt;PlatzverteilungEintragDto&gt;](PlatzverteilungEintragDto.md)

## Example

```typescript
import type { HortDto } from ''

// TODO: Update the object below with actual values
const example = {
  "einrichtungstraeger": null,
  "fertigstellungsmonat": null,
  "sobonRelevant": null,
  "muenchnerKitafoerderung": null,
  "regionalhort": null,
  "integrationseinrichtung": null,
  "nameTraeger": null,
  "gesamtplaetzeNachBE": null,
  "hortplaetzeNachBE": null,
  "belegungHortplaetze": null,
  "ueberregionaleHortplaetze": null,
  "sollBelegungHortplaetzeKePlus": null,
  "sollBelegungHortplaetze": null,
  "integrationsplaetzeHortKePlus": null,
  "integrationsplaetzeHort": null,
  "belegungIntegrationsplaetzeHort": null,
  "linkKePlus": null,
  "verteilungGrundschulsprengel": null,
} satisfies HortDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as HortDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


