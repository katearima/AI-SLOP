import type { Scenario, Incident, Forecast, PolicyAnalysis, Track } from "@/lib/types";
import { agentsConsequentialDecisions } from "./scenarios/agents-consequential-decisions";
import { agentsReportFailures } from "./scenarios/agents-report-failures";
import { aiComputeNvidia } from "./scenarios/ai-compute-nvidia";
import { aiHiringSystem } from "./scenarios/ai-hiring-system";
import { aiNuclearArmsRace } from "./scenarios/ai-nuclear-arms-race";
import { chatbotDoctor } from "./scenarios/chatbot-doctor";
import { clonedVoice } from "./scenarios/cloned-voice";
import { delayModelRelease } from "./scenarios/delay-model-release";
import { discloseDangerousCapabilities } from "./scenarios/disclose-dangerous-capabilities";
import { engagementMaximizingSocialMedia } from "./scenarios/engagement-maximizing-social-media";
import { fakeAcademicReferences } from "./scenarios/fake-academic-references";
import { glmCyber } from "./scenarios/glm-open-weight-cyber";
import { governmentControlOfLabs } from "./scenarios/government-control-of-labs";
import { hfIncident } from "./scenarios/hugging-face-incident";
import { mandateSafetyEvaluations } from "./scenarios/mandate-safety-evaluations";
import { openModelDilemma } from "./scenarios/open-model-dilemma";
import { privateDataTraining } from "./scenarios/private-data-training";
import { schoolsBanGenai } from "./scenarios/schools-ban-genai";
import { usChinaAiDeal } from "./scenarios/us-china-ai-deal";
import { whoControlsCompute } from "./scenarios/who-controls-compute";
import { incidents as incidentData } from "./incidents";
import { forecasts as forecastData } from "./forecasts";
import { policies as policyData } from "./policies";

/**
 * Content registry. To publish a new scenario, add its data file under
 * ./scenarios and list it here (or create it in /admin and export the JSON).
 */
export const scenarios: Scenario[] = [
  agentsConsequentialDecisions,
  agentsReportFailures,
  aiComputeNvidia,
  aiHiringSystem,
  aiNuclearArmsRace,
  chatbotDoctor,
  clonedVoice,
  delayModelRelease,
  discloseDangerousCapabilities,
  engagementMaximizingSocialMedia,
  fakeAcademicReferences,
  glmCyber,
  governmentControlOfLabs,
  hfIncident,
  mandateSafetyEvaluations,
  openModelDilemma,
  privateDataTraining,
  schoolsBanGenai,
  usChinaAiDeal,
  whoControlsCompute,
].filter((s) => s.publication === "published");

export const incidents: Incident[] = incidentData;
export const forecasts: Forecast[] = forecastData;
export const policies: PolicyAnalysis[] = policyData;

export const getScenario = (id: string) => scenarios.find((s) => s.id === id);
export const getIncident = (id: string) => incidents.find((s) => s.id === id);
export const getForecast = (id: string) => forecasts.find((s) => s.id === id);
export const getPolicy = (id: string) => policies.find((s) => s.id === id);

export const scenariosByTrack = (t: Track) => scenarios.filter((s) => s.track === t);
export const scenariosByCategory = (c: string) => scenarios.filter((s) => s.category === c);

export const trackMeta: Record<Track, { label: string; href: string }> = {
  life: { label: "AI in Your Life", href: "/life" },
  decision: { label: "AI Decision Lab", href: "/decision-lab" },
  futures: { label: "AI Futures", href: "/futures" },
  investigation: { label: "Investigation", href: "/investigations/open-model-dilemma" },
};
