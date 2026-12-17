import { describe, expect, test } from "vitest";
import {
  eigenerGrundschulsprengel,
  eigenerKitaplanungsbereich,
  findFaultInPlatzverteilung,
  findFaultInPlatzverteilungEintrag,
  summeAnteile,
} from "@/utils/Platzverteilung";
import type { VerortungPointDto } from "@/api/api-client/isi-backend";

describe("Platzverteilung", () => {
  test("summeAnteile addiert nur gültige Zahlen", () => {
    expect(summeAnteile(undefined)).toBe(0);
    expect(
      summeAnteile([
        { planungsbereich: "21_45", anteil: 60 },
        { planungsbereich: "22_15", anteil: 40 },
      ]),
    ).toBe(100);
    expect(summeAnteile([{ planungsbereich: "21_45", anteil: Number.NaN }])).toBe(0);
  });

  test("findFaultInPlatzverteilung akzeptiert keine oder eine vollständige Verteilung", () => {
    expect(findFaultInPlatzverteilung(undefined, "Hortplätze")).toBeNull();
    expect(findFaultInPlatzverteilung([], "Hortplätze")).toBeNull();
    expect(
      findFaultInPlatzverteilung(
        [
          { planungsbereich: "101", anteil: 50 },
          { planungsbereich: "102", anteil: 50 },
        ],
        "Hortplätze",
      ),
    ).toBeNull();
  });

  test("findFaultInPlatzverteilung meldet falsche Summe, doppelte Bereiche und ungültige Anteile", () => {
    expect(
      findFaultInPlatzverteilung(
        [
          { planungsbereich: "101", anteil: 50 },
          { planungsbereich: "102", anteil: 40 },
        ],
        "Hortplätze",
      ),
    ).toBe("Verteilung der Hortplätze: Die Anteile ergeben 90 % statt 100 %");
    expect(
      findFaultInPlatzverteilung(
        [
          { planungsbereich: "101", anteil: 50 },
          { planungsbereich: "101", anteil: 50 },
        ],
        "Hortplätze",
      ),
    ).toBe("Verteilung der Hortplätze: Der Planungsbereich 101 ist bereits in der Verteilung enthalten");
    expect(findFaultInPlatzverteilung([{ planungsbereich: "101", anteil: 0 }], "Hortplätze")).toContain(
      "ganze Zahl zwischen 1 und 100",
    );
    expect(findFaultInPlatzverteilung([{ planungsbereich: " ", anteil: 100 }], "Hortplätze")).toContain(
      "Planungsbereich auswählen",
    );
  });

  test("findFaultInPlatzverteilungEintrag prüft gegen die anderen Einträge", () => {
    const andere = [{ planungsbereich: "21_45", anteil: 60 }];
    expect(findFaultInPlatzverteilungEintrag({ planungsbereich: "22_15", anteil: 40 }, andere)).toBeNull();
    expect(findFaultInPlatzverteilungEintrag({ planungsbereich: " 21_45 ", anteil: 40 }, andere)).not.toBeNull();
    expect(findFaultInPlatzverteilungEintrag({ planungsbereich: "22_15", anteil: 40.5 }, andere)).not.toBeNull();
    expect(findFaultInPlatzverteilungEintrag({ planungsbereich: "22_15" }, andere)).not.toBeNull();
  });

  test("eigener Planungsbereich kommt aus dem ersten Eintrag der Verortung", () => {
    const verortung = {
      kitaplanungsbereiche: [{ kitaPlb: 2145, kitaPlbT: "21_45" }],
      grundschulsprengel: new Set([{ nummer: 101 }]),
    } as unknown as VerortungPointDto;
    expect(eigenerKitaplanungsbereich(verortung)).toBe("21_45");
    expect(eigenerGrundschulsprengel(verortung)).toBe("101");
    expect(eigenerKitaplanungsbereich(undefined)).toBeUndefined();
    expect(eigenerGrundschulsprengel({} as VerortungPointDto)).toBeUndefined();
  });
});
