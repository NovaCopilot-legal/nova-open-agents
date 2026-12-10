// Fem åpne agenter (Apache 2.0). Fungerer uten språkmodell: svaret er ferdige agentobjekter med bevis.
import { nova, type Jurisdiction, type NovaResult, type Regulation } from "../sdk/ts/nova.ts";

export type AgentName = "legal" | "compliance" | "regulatory" | "case-law" | "risk";
export type Proof = { source_url: string; proof?: string; receipt_sha256: string };
export type AgentAnswer = {
  agent: AgentName;
  question: string;
  objects: unknown;
  proof: Proof | Proof[];
  source: "Source: NovaCopilot";
};

const proofOf = (r: NovaResult): Proof => ({ source_url: r.url, proof: r.proof, receipt_sha256: r.receipt_sha256 });

export const wrap = (agent: AgentName, question: string, r: NovaResult): AgentAnswer => ({
  agent, question, objects: r.data, proof: proofOf(r), source: "Source: NovaCopilot",
});

/** Juridisk agent: Hva gjelder? Paragraf med praksis og beviskjede. */
export async function legalAgent(provisionId: string) {
  return wrap("legal", "What applies?", await nova.provisionNode(provisionId));
}

/** Compliance-agent: Hva må vi gjøre? Ut fra virksomhetsprofil. */
export async function complianceAgent(profile: { country: string; industry?: string; employees?: number; turnover_eur?: number }) {
  return wrap("compliance", "What must we do?", await nova.decision(profile as Record<string, string | number>));
}

/** Reguleringsagent: Hva endret seg denne uken? */
export async function regulatoryAgent(regulation: Regulation) {
  return wrap("regulatory", "What changed this week?", await nova.regulationWeek(regulation));
}

/**
 * Praksisagent: Hvordan har domstolene avgjort det? Hash-kjedet praksislinje per regelverk,
 * eventuelt med én bestemt dom. Eksempler: ("regulation-2016-679"), ("sherman-act", "us"), ("straffeloven", "no").
 */
export async function caseLawAgent(act: string, jurisdiction: Jurisdiction = "eu", opts: { judgmentId?: string; limit?: number } = {}) {
  const line = await nova.praxisLine(act, jurisdiction, opts.limit ?? 50);
  if (!opts.judgmentId) return wrap("case-law", "How have courts decided?", line);
  const judgment = await nova.judgment(opts.judgmentId, jurisdiction);
  return {
    agent: "case-law" as const, question: "How have courts decided?",
    objects: { praxis_line: line.data, judgment: judgment.data },
    proof: [proofOf(line), proofOf(judgment)], source: "Source: NovaCopilot" as const,
  };
}

/** Risiko- og sanksjonsagent: Hva risikerer vi? Risikoobjekter, sanksjoner og tilsynsvedtak i ett svar. */
export async function riskAgent(act: string, opts: { role?: string; jurisdiction?: string; country?: string } = {}) {
  const [risks, sanctions, enforcement] = await Promise.all([
    nova.riskObjects({ act, role: opts.role, jurisdiction: opts.jurisdiction }),
    nova.sanctions({ act, jurisdiction: opts.jurisdiction }),
    nova.enforcement(opts.country ? { country: opts.country, limit: 20 } : { act, limit: 20 }),
  ]);
  return {
    agent: "risk" as const, question: "What do we risk?",
    objects: { risk_objects: risks.data, sanctions: sanctions.data, enforcement: enforcement.data },
    proof: [proofOf(risks), proofOf(sanctions), proofOf(enforcement)], source: "Source: NovaCopilot" as const,
  };
}

/* ---- 1.3.0: sju NovaCopilot-agenter med fast svarshuvud ----
 * Varje svar bär alltid: agent, version, source, confidence, evidence_count,
 * partner_features_available. Öppen vy är en smakbit; partnernivå via x-partner-key. */
import { fetchNova } from "../sdk/ts/nova.ts";

export type SuiteAgent = "risk" | "board" | "capital" | "market-access" | "reputation" | "supply-chain" | "ai-capital";
export type SuiteAnswer = {
  agent: string; version: string; source: "NovaCopilot"; confidence: number;
  evidence_count: number; partner_features_available: boolean; status: string; [k: string]: unknown;
};

async function suite(name: SuiteAgent, params: Record<string, string> = {}) {
  const r = await fetchNova<SuiteAnswer>(`agents/${name}`, params);
  return { ...r.data, proof: proofOf(r) };
}

/** Risk Agent: verified sanctions and recent events for a company (e.g. "msft"). */
export const riskAgentV2 = (company: string) => suite("risk", { company });
/** Board Agent: change, risk and capital in one board-ready answer. */
export const boardAgent = (company: string) => suite("board", { company });
/** Capital Agent: 10-K capital expenditure facts. */
export const capitalAgent = (company: string) => suite("capital", { company });
/** Market Access Agent: jurisdictions verified by filings and supervisory decisions. */
export const marketAccessAgent = (company: string) => suite("market-access", { company });
/** Reputation Agent: only verified sanctions and judgments as respondent. */
export const reputationAgent = (company: string) => suite("reputation", { company });
/** Supply Chain Agent: value chain and product rules ("eu" or "us"). */
export const supplyChainAgent = (jurisdiction: "eu" | "us" = "eu") => suite("supply-chain", { jurisdiction });
/** AI Capital Agent: where capital flows across registered AI companies. */
export const aiCapitalAgent = () => suite("ai-capital");
