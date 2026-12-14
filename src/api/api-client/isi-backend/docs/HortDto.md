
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
`hortplaetzeNachBE` | number
`belegungHortplaetze` | number
`ueberregionaleHortplaetze` | number
`sollBelegungHortKePlus` | number
`sollBelegungHort` | number
`integrationsplaetzeHortKePlus` | number
`integrationsplaetzeHort` | number
`belegungIntegrationsplaetzeHort` | number
`linkKePlus` | string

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
  "hortplaetzeNachBE": null,
  "belegungHortplaetze": null,
  "ueberregionaleHortplaetze": null,
  "sollBelegungHortKePlus": null,
  "sollBelegungHort": null,
  "integrationsplaetzeHortKePlus": null,
  "integrationsplaetzeHort": null,
  "belegungIntegrationsplaetzeHort": null,
  "linkKePlus": null,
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


