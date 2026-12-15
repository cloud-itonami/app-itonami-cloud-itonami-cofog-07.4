export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-cofog-07.4" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-cofog-07-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.vectorsurveycoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiCofog074" as const;
export const ONTOLOGY_DISPLAY_NAME = "Public Health Vector Survey Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous mosquito/vector and environmental-health survey operations governed by a public-health governor, covering sensor readings, survey logs, service scheduling, outbreak escalation," as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/vector-survey-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EnvironmentalReading": "readingId",
  "VectorSurveyLog": "surveyLogId",
  "ServiceVisitSchedule": "scheduleId",
  "OutbreakSignal": "signalId",
  "AuditLedgerEntry": "ledgerEntryId",
  "GovernorPolicy": "policyId"
} as const;
export const ACTION_BINDINGS = {
  "log-environmental-reading": {
    "objectType": "EnvironmentalReading",
    "primaryKey": "readingId"
  },
  "create-vector-survey-log": {
    "objectType": "VectorSurveyLog",
    "primaryKey": "surveyLogId"
  },
  "propose-service-visit": {
    "objectType": "ServiceVisitSchedule",
    "primaryKey": "scheduleId"
  },
  "escalate-outbreak-signal": {
    "objectType": "OutbreakSignal",
    "primaryKey": "signalId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "policyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
