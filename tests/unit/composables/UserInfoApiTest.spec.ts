import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { useUserInfoApi } from "@/composables/requests/UserInfoApi";

const mockToastError = vi.fn();

vi.mock("vue-toastification", () => ({
  useToast: () => ({ error: mockToastError }),
}));

function mockFetchJson(json: object): void {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ json: () => Promise.resolve(json) }));
}

const basisUserinfo = {
  surname: "Muster",
  email: "max.muster@example.org",
  department: "RBS",
  resource_access: { isi: { roles: ["sachbearbeitung"] } },
};

describe("UserInfoApiTest.spec.ts", () => {
  beforeEach(() => {
    mockToastError.mockReset();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("übernimmt den Vornamen aus dem Claim 'givenname'", async () => {
    mockFetchJson({ ...basisUserinfo, givenname: "Max" });
    const userinfo = await useUserInfoApi().getUserinfo();
    expect(userinfo.givenname).toBe("Max");
    expect(userinfo.surname).toBe("Muster");
    expect(userinfo.roles).toEqual(["sachbearbeitung"]);
  });

  test("übernimmt den Vornamen ersatzweise aus dem OIDC-Claim 'given_name'", async () => {
    mockFetchJson({ ...basisUserinfo, given_name: "Max" });
    const userinfo = await useUserInfoApi().getUserinfo();
    expect(userinfo.givenname).toBe("Max");
  });

  test("lässt den Vornamen leer, wenn kein Vornamen-Claim geliefert wird", async () => {
    mockFetchJson(basisUserinfo);
    const userinfo = await useUserInfoApi().getUserinfo();
    expect(userinfo.givenname).toBeUndefined();
  });

  test("liefert ein leeres Nutzerobjekt und zeigt einen Fehler, wenn die Nutzerinformationen nicht geladen werden können", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    const userinfo = await useUserInfoApi().getUserinfo();
    expect(userinfo.givenname).toBe("");
    expect(mockToastError).toHaveBeenCalledTimes(1);
  });
});
