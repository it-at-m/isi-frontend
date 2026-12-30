
# SearchQueryAndSortingDto


## Properties

Name | Type
------------ | -------------
`searchQuery` | string
`selectBauleitplanverfahren` | boolean
`selectBaugenehmigungsverfahren` | boolean
`selectWeiteresVerfahren` | boolean
`selectBauvorhaben` | boolean
`selectGrundschule` | boolean
`selectGsNachmittagBetreuung` | boolean
`selectHausFuerKinder` | boolean
`selectHort` | boolean
`selectTagesheim` | boolean
`selectKindergarten` | boolean
`selectKinderkrippe` | boolean
`selectMittelschule` | boolean
`selectNachbarschaftstreff` | boolean
`filterStadtbezirkNummer` | Array&lt;string&gt;
`filterKitaplanungsbereichKitaPlbT` | Array&lt;string&gt;
`filterGrundschulsprengelNummer` | Array&lt;number&gt;
`filterMittelschulsprengelNummer` | Array&lt;number&gt;
`filterRealisierungsbeginnVon` | number
`filterRealisierungsbeginnBis` | number
`filterNurEigeneAbfragen` | boolean
`filterNurEigeneVorgaenge` | boolean
`filterNurEigeneInfrastruktureinrichtungen` | boolean
`filterStatusAbfrage` | [Array&lt;StatusAbfrage&gt;](StatusAbfrage.md)
`filterSobonRelevant` | [UncertainBoolean](UncertainBoolean.md)
`filterWeGesamtVon` | number
`filterWeGesamtBis` | number
`filterGfWohnenGeplantVon` | number
`filterGfWohnenGeplantBis` | number
`filterVerfahrensstand` | Array&lt;string&gt;
`filterInfrastruktureinrichtungStatus` | Array&lt;string&gt;
`filterAnlassPlanung` | Array&lt;string&gt;
`page` | number
`pageSize` | number
`sortBy` | string
`sortOrder` | string

## Example

```typescript
import type { SearchQueryAndSortingDto } from ''

// TODO: Update the object below with actual values
const example = {
  "searchQuery": null,
  "selectBauleitplanverfahren": null,
  "selectBaugenehmigungsverfahren": null,
  "selectWeiteresVerfahren": null,
  "selectBauvorhaben": null,
  "selectGrundschule": null,
  "selectGsNachmittagBetreuung": null,
  "selectHausFuerKinder": null,
  "selectHort": null,
  "selectTagesheim": null,
  "selectKindergarten": null,
  "selectKinderkrippe": null,
  "selectMittelschule": null,
  "selectNachbarschaftstreff": null,
  "filterStadtbezirkNummer": null,
  "filterKitaplanungsbereichKitaPlbT": null,
  "filterGrundschulsprengelNummer": null,
  "filterMittelschulsprengelNummer": null,
  "filterRealisierungsbeginnVon": null,
  "filterRealisierungsbeginnBis": null,
  "filterNurEigeneAbfragen": null,
  "filterNurEigeneVorgaenge": null,
  "filterNurEigeneInfrastruktureinrichtungen": null,
  "filterStatusAbfrage": null,
  "filterSobonRelevant": null,
  "filterWeGesamtVon": null,
  "filterWeGesamtBis": null,
  "filterGfWohnenGeplantVon": null,
  "filterGfWohnenGeplantBis": null,
  "filterVerfahrensstand": null,
  "filterInfrastruktureinrichtungStatus": null,
  "filterAnlassPlanung": null,
  "page": null,
  "pageSize": null,
  "sortBy": null,
  "sortOrder": null,
} satisfies SearchQueryAndSortingDto

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as SearchQueryAndSortingDto
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


