
# TagesheimDto


## Properties

Name | Type
------------ | -------------
`einrichtungstraeger` | string
`fertigstellungsmonat` | number
`integrationseinrichtung` | boolean
`gesamtplaetzeNachBE` | number
`tagesheimplaetzeNachBE` | number
`belegungTagesheimplaetze` | number
`ueberregionaleTagesheimplaetze` | number
`sollBelegungTagesheimplaetzeKePlus` | number
`sollBelegungTagesheimplaetze` | number
`integrationsplaetzeTagesheimKePlus` | number
`integrationsplaetzeTagesheim` | number
`belegungIntegrationsplaetzeTagesheim` | number
`linkKePlus` | string

## Example

```typescript
import type { TagesheimDto } from ''

// TODO: Update the object below with actual values
const example = {
  "einrichtungstraeger": null,
  "fertigstellungsmonat": null,
  "integrationseinrichtung": null,
  "gesamtplaetzeNachBE": null,
  "tagesheimplaetzeNachBE": null,
  "belegungTagesheimplaetze": null,
  "ueberregionaleTagesheimplaetze": null,
  "sollBelegungTagesheimplaetzeKePlus": null,
  "sollBelegungTagesheimplaetze": null,
  "integrationsplaetzeTagesheimKePlus": null,
  "integrationsplaetzeTagesheim": null,
  "belegungIntegrationsplaetzeTagesheim": null,
  "linkKePlus": null,
} satisfies TagesheimDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TagesheimDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


