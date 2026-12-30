import type { SearchQueryAndSortingDto } from "@/api/api-client/isi-backend";

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface SearchQueryAndSortingModel extends SearchQueryAndSortingDto {}
class SearchQueryAndSortingModel {
  constructor(searchQueryAndSortingDto: SearchQueryAndSortingDto) {
    Object.assign(this, searchQueryAndSortingDto, {});
  }

  public allObjectTypesSelected(): boolean {
    return (
      this.selectBauleitplanverfahren &&
      this.selectBaugenehmigungsverfahren &&
      this.selectWeiteresVerfahren &&
      this.selectBauvorhaben &&
      this.selectGrundschule &&
      this.selectGsNachmittagBetreuung &&
      this.selectHausFuerKinder &&
      this.selectHort &&
      this.selectTagesheim &&
      this.selectKinderkrippe &&
      this.selectKindergarten &&
      this.selectMittelschule &&
      this.selectNachbarschaftstreff
    );
  }

  public allObjectTypesDeselected(): boolean {
    return (
      !this.selectBauleitplanverfahren &&
      !this.selectBaugenehmigungsverfahren &&
      !this.selectWeiteresVerfahren &&
      !this.selectBauvorhaben &&
      !this.selectGrundschule &&
      !this.selectGsNachmittagBetreuung &&
      !this.selectHausFuerKinder &&
      !this.selectHort &&
      !this.selectTagesheim &&
      !this.selectKinderkrippe &&
      !this.selectKindergarten &&
      !this.selectMittelschule &&
      !this.selectNachbarschaftstreff
    );
  }
}
export { SearchQueryAndSortingModel as default };
