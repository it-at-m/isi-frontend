
# UpdateInfrastruktureinrichtungRequest


## Properties

Name | Type
------------ | -------------
`id` | string
`version` | number
`createdDateTime` | Date
`lastModifiedDateTime` | Date
`bearbeitendePerson` | [BearbeitendePersonDto](BearbeitendePersonDto.md)
`bearbeitungshistorie` | [Array&lt;BearbeitungshistorieDto&gt;](BearbeitungshistorieDto.md)
`infrastruktureinrichtungTyp` | string
`lfdNr` | number
`bauvorhaben` | string
`adresse` | [AdresseDto](AdresseDto.md)
`verortung` | [VerortungPointDto](VerortungPointDto.md)
`nameEinrichtung` | string
`fertigstellungsjahr` | number
`status` | string
`flaecheGesamtgrundstueck` | number
`flaecheTeilgrundstueck` | number
`idKibigWeb` | string
`anlassPlanung` | string
`schule` | [SchuleDto](SchuleDto.md)
`artGsNachmittagBetreuung` | string
`anzahlHortPlaetze` | number
`anzahlHortGruppen` | number
`wohnungsnaheHortPlaetze` | number
`einrichtungstraeger` | string
`verteilungGrundschulsprengel` | [Array&lt;PlatzverteilungEintragDto&gt;](PlatzverteilungEintragDto.md)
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
`regionalhort` | boolean
`kooperation` | string
`kooperationFreieEingabe` | string
`tagesheimplaetzeNachBE` | number
`belegungTagesheimplaetze` | number
`ueberregionaleTagesheimplaetze` | number
`sollBelegungTagesheimplaetzeKePlus` | number
`sollBelegungTagesheimplaetze` | number
`integrationsplaetzeTagesheimKePlus` | number
`integrationsplaetzeTagesheim` | number
`belegungIntegrationsplaetzeTagesheim` | number

## Example

```typescript
import type { UpdateInfrastruktureinrichtungRequest } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "version": null,
  "createdDateTime": null,
  "lastModifiedDateTime": null,
  "bearbeitendePerson": null,
  "bearbeitungshistorie": null,
  "infrastruktureinrichtungTyp": null,
  "lfdNr": null,
  "bauvorhaben": null,
  "adresse": null,
  "verortung": null,
  "nameEinrichtung": null,
  "fertigstellungsjahr": null,
  "status": null,
  "flaecheGesamtgrundstueck": null,
  "flaecheTeilgrundstueck": null,
  "idKibigWeb": null,
  "anlassPlanung": null,
  "schule": null,
  "artGsNachmittagBetreuung": null,
  "anzahlHortPlaetze": null,
  "anzahlHortGruppen": null,
  "wohnungsnaheHortPlaetze": null,
  "einrichtungstraeger": null,
  "verteilungGrundschulsprengel": null,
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
  "regionalhort": null,
  "kooperation": null,
  "kooperationFreieEingabe": null,
  "tagesheimplaetzeNachBE": null,
  "belegungTagesheimplaetze": null,
  "ueberregionaleTagesheimplaetze": null,
  "sollBelegungTagesheimplaetzeKePlus": null,
  "sollBelegungTagesheimplaetze": null,
  "integrationsplaetzeTagesheimKePlus": null,
  "integrationsplaetzeTagesheim": null,
  "belegungIntegrationsplaetzeTagesheim": null,
} satisfies UpdateInfrastruktureinrichtungRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UpdateInfrastruktureinrichtungRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


