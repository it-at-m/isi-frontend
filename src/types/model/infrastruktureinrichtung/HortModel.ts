import type { HortDto } from "@/api/api-client/isi-backend";
import _ from "lodash";
import AdresseModel from "@/types/model/common/AdresseModel";
import { createAdresseDto } from "@/utils/Factories";

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface HortModel extends HortDto {}
class HortModel {
  constructor(hort: HortDto) {
    Object.assign(this, hort, {});
    if (_.isNil(hort.adresse)) {
      this.adresse = new AdresseModel(createAdresseDto());
    } else {
      this.adresse = new AdresseModel(hort.adresse);
    }
  }
}
export { HortModel as default };
