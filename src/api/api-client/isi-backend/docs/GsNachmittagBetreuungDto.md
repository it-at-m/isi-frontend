
# GsNachmittagBetreuungDto


## Properties

Name | Type
------------ | -------------
`artGsNachmittagBetreuung` | string
`anzahlHortPlaetze` | number
`anzahlHortGruppen` | number
`wohnungsnaheHortPlaetze` | number
`einrichtungstraeger` | string
`verteilungGrundschulsprengel` | [Array&lt;PlatzverteilungEintragDto&gt;](PlatzverteilungEintragDto.md)

## Example

```typescript
import type { GsNachmittagBetreuungDto } from ''

// TODO: Update the object below with actual values
const example = {
  "artGsNachmittagBetreuung": null,
  "anzahlHortPlaetze": null,
  "anzahlHortGruppen": null,
  "wohnungsnaheHortPlaetze": null,
  "einrichtungstraeger": null,
  "verteilungGrundschulsprengel": null,
} satisfies GsNachmittagBetreuungDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as GsNachmittagBetreuungDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


