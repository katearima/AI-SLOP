import { describe, it, expect } from "vitest";
import { validateScenario, validateIncident, validateForecast, validatePolicy } from "@/lib/validate";
import { enumeratePaths } from "@/lib/engine";
import type { Scenario, Incident, Forecast, PolicyAnalysis } from "@/lib/types";

/**
 * Validates every piece of seed content. Scenario files are discovered
 * automatically: any object export from src/content/scenarios/*.ts that
 * looks like a Scenario is checked.
 */

const modules = import.meta.glob("./scenarios/*.ts", { eager: true }) as Record<string, Record<string, unknown>>;
const scenarios: Scenario[] = Object.values(modules).flatMap((m) =>
  Object.values(m).filter((v): v is Scenario => !!v && typeof v === "object" && "nodes" in (v as object) && "startNode" in (v as object)),
);

describe("scenarios", () => {
  it("are discovered", () => expect(scenarios.length).toBeGreaterThan(0));
  it("have unique ids", () => {
    const ids = scenarios.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  for (const s of scenarios) {
    it(`${s.id} passes validation with no errors`, () => {
      const errors = validateScenario(s).filter((i) => i.level === "error");
      expect(errors).toEqual([]);
    });
    it(`${s.id} has at least one complete path`, () => {
      expect(enumeratePaths(s).length).toBeGreaterThan(0);
    });
  }
});

describe("ending verdicts", () => {
  const s = scenarios.find((x) => x.id === "government-control-of-labs")!;
  const endings = Object.values(s.nodes).filter((n) => n.kind === "ending");
  it("government-control-of-labs judges every ending", () => {
    expect(s.verdictBasis).toBeTruthy();
    for (const n of endings) expect(n.verdict, n.id).toBeDefined();
  });
  it("government-control-of-labs spotlights one best and one worst ending", () => {
    for (const tier of ["best", "worst"] as const) {
      expect(endings.filter((n) => n.verdict?.tier === tier && n.verdict.spotlight)).toHaveLength(1);
    }
  });
  it("rejects a verdict on a non-ending node", () => {
    const bad: Scenario = { ...s, nodes: { ...s.nodes, decide: { ...s.nodes.decide, verdict: { tier: "best", headline: "Not an ending", gains: [], losses: [] } } } };
    expect(validateScenario(bad).some((i) => i.level === "error" && i.message.includes("Only ending nodes"))).toBe(true);
  });
});

const optional = import.meta.glob(["./incidents.ts", "./forecasts.ts", "./policies.ts"], { eager: true }) as Record<string, Record<string, unknown>>;
const arr = <T,>(name: string): T[] => Object.values(optional).flatMap((m) => (Array.isArray(m[name]) ? (m[name] as T[]) : []));

describe("incidents, forecasts, policies", () => {
  it("module discovery runs", () => expect(Array.isArray(arr("incidents"))).toBe(true));
  for (const i of arr<Incident>("incidents")) it(`incident ${i.id}`, () => expect(validateIncident(i).filter((x) => x.level === "error")).toEqual([]));
  for (const f of arr<Forecast>("forecasts")) it(`forecast ${f.id}`, () => expect(validateForecast(f).filter((x) => x.level === "error")).toEqual([]));
  for (const p of arr<PolicyAnalysis>("policies")) it(`policy ${p.id}`, () => expect(validatePolicy(p).filter((x) => x.level === "error")).toEqual([]));
});
