import RequestUtils from "@/utils/RequestUtils";
import { Userinfo } from "@/types/common/Userinfo";
import { useToast } from "vue-toastification";
import _ from "lodash";

const base = (import.meta.env.VITE_VUE_APP_API_URL ?? "").trim();

// eslint-disable-next-line
export function useUserInfoApi() {
  async function getUserinfo(): Promise<Userinfo> {
    const fetchServicesUrl = base ? `${base.replace(/\/+$/, "")}/api/sso/userinfo` : `/api/sso/userinfo`;
    const toast = useToast();
    let userinfo = new Userinfo();

    try {
      const response = await fetch(fetchServicesUrl, RequestUtils.getGETConfig());
      const json = await response.json();
      userinfo = mapJson(json);
    } catch {
      // Wenn die Nutzerinformationen nicht geladen werden können wird ein leeres Nutzerobjekt zurückgegeben.
      toast.error("Die Nutzerinformationen konnten nicht geladen werden.", { timeout: false });
      userinfo.givenname = "";
      userinfo.surname = "";
      userinfo.department = "";
      userinfo.email = "";
      userinfo.roles = [""];
    }

    return userinfo;
  }

  // eslint-disable-next-line
  function mapJson(json: any): Userinfo {
    const userinfo: Userinfo = new Userinfo();
    userinfo.surname = !_.isNil(json.surname) ? json.surname : undefined;
    // Das SSO liefert den Vornamen im Claim "givenname" (wie auch vom Backend ausgewertet), nicht im OIDC-Standard "given_name".
    userinfo.givenname = json.givenname ?? json.given_name ?? undefined;
    userinfo.email = !_.isNil(json.email) ? json.email : undefined;
    userinfo.department = !_.isNil(json.department) ? json.department : undefined;
    userinfo.roles = !_.isNil(json.resource_access.isi.roles) ? json.resource_access.isi.roles : undefined;
    return userinfo;
  }

  return { getUserinfo };
}
