
# HausFuerKinderDto


## Properties

Name | Type
------------ | -------------
`einrichtungstraeger` | string
`fertigstellungsmonat` | number
`sobonRelevant` | [UncertainBoolean](UncertainBoolean.md)
`muenchnerKitafoerderung` | boolean
`miniKita` | boolean
`kitz` | boolean
`integrationseinrichtung` | boolean
`nameTraeger` | string
`gesamtplaetzeNachBE` | number
`kinderkrippenplaetzeNachBE` | number
`ueberregionaleKinderkrippenplaetze` | number
`belegungKinderkrippenplaetze` | number
`sollBelegungKinderkrippenplaetzeKePlus` | number
`sollBelegungKinderkrippenplaetze` | number
`integrationsplaetzeKinderkrippeKePlus` | number
`integrationsplaetzeKinderkrippe` | number
`belegungIntegrationsplaetzeKinderkrippe` | number
`kindergartenplaetzeNachBE` | number
`ueberregionaleKindergartenplaetze` | number
`belegungKindergartenplaetze` | number
`sollBelegungKindergartenplaetzeKePlus` | number
`sollBelegungKindergartenplaetze` | number
`integrationsplaetzeKindergartenKePlus` | number
`integrationsplaetzeKindergarten` | number
`belegungIntegrationsplaetzeKindergarten` | number
`hortplaetzeNachBE` | number
`ueberregionaleHortplaetze` | number
`belegungHortplaetze` | number
`sollBelegungHortplaetzeKePlus` | number
`sollBelegungHortplaetze` | number
`integrationsplaetzeHortKePlus` | number
`integrationsplaetzeHort` | number
`belegungIntegrationsplaetzeHort` | number
`linkKePlus` | string
`verteilungKitaplanungsbereiche` | [Array&lt;PlatzverteilungEintragDto&gt;](PlatzverteilungEintragDto.md)
`verteilungGrundschulsprengel` | [Array&lt;PlatzverteilungEintragDto&gt;](PlatzverteilungEintragDto.md)

## Example

```typescript
import type { HausFuerKinderDto } from ''

// TODO: Update the object below with actual values
const example = {
  "einrichtungstraeger": null,
  "fertigstellungsmonat": null,
  "sobonRelevant": null,
  "muenchnerKitafoerderung": null,
  "miniKita": null,
  "kitz": null,
  "integrationseinrichtung": null,
  "nameTraeger": null,
  "gesamtplaetzeNachBE": null,
  "kinderkrippenplaetzeNachBE": null,
  "ueberregionaleKinderkrippenplaetze": null,
  "belegungKinderkrippenplaetze": null,
  "sollBelegungKinderkrippenplaetzeKePlus": null,
  "sollBelegungKinderkrippenplaetze": null,
  "integrationsplaetzeKinderkrippeKePlus": null,
  "integrationsplaetzeKinderkrippe": null,
  "belegungIntegrationsplaetzeKinderkrippe": null,
  "kindergartenplaetzeNachBE": null,
  "ueberregionaleKindergartenplaetze": null,
  "belegungKindergartenplaetze": null,
  "sollBelegungKindergartenplaetzeKePlus": null,
  "sollBelegungKindergartenplaetze": null,
  "integrationsplaetzeKindergartenKePlus": null,
  "integrationsplaetzeKindergarten": null,
  "belegungIntegrationsplaetzeKindergarten": null,
  "hortplaetzeNachBE": null,
  "ueberregionaleHortplaetze": null,
  "belegungHortplaetze": null,
  "sollBelegungHortplaetzeKePlus": null,
  "sollBelegungHortplaetze": null,
  "integrationsplaetzeHortKePlus": null,
  "integrationsplaetzeHort": null,
  "belegungIntegrationsplaetzeHort": null,
  "linkKePlus": null,
  "verteilungKitaplanungsbereiche": null,
  "verteilungGrundschulsprengel": null,
} satisfies HausFuerKinderDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as HausFuerKinderDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


