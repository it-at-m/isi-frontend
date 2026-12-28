import type { TagesheimDto } from "@/api/api-client/isi-backend";
import _ from "lodash";
import AdresseModel from "@/types/model/common/AdresseModel";
import { createAdresseDto } from "@/utils/Factories";

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface TagesheimModel extends TagesheimDto {}
class TagesheimModel {
  constructor(tagesheim: TagesheimDto) {
    Object.assign(this, tagesheim, {});
    if (_.isNil(tagesheim.adresse)) {
      this.adresse = new AdresseModel(createAdresseDto());
    } else {
      this.adresse = new AdresseModel(tagesheim.adresse);
    }
  }
}
export { TagesheimModel as default };
