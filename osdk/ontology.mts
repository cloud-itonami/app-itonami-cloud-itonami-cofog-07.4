import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objEnvironmentalReading = defineObject({
  apiName: "EnvironmentalReading",
  displayName: "Environmental Reading",
  pluralDisplayName: "Environmental Readings",
  description: "A single sensor-grounded measurement of mosquito density, temperature, humidity, or other environmental parameters captured by the survey robot during a field operation.",
  primaryKeyPropertyApiName: "readingId",
  titlePropertyApiName: "readingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    readingId: str(),
    sensorType: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    capturedAt: ts(),
    geographicZone: str(),
    isVerified: bool(),
    surveyLogId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVectorSurveyLog = defineObject({
  apiName: "VectorSurveyLog",
  displayName: "Vector Survey Log",
  pluralDisplayName: "Vector Survey Logs",
  description: "An append-only record of a completed vector-control survey operation, aggregating environmental readings and survey metadata under governor approval.",
  primaryKeyPropertyApiName: "surveyLogId",
  titlePropertyApiName: "surveyLogId",
  implementsInterfaces: interfaceMapping,
  properties: {
    surveyLogId: str(),
    surveyDate: ts(),
    surveyZone: str(),
    totalReadings: int(),
    riskAssessment: str(),
    governorDecision: str(),
    isApproved: bool(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceVisitSchedule = defineObject({
  apiName: "ServiceVisitSchedule",
  displayName: "Service Visit Schedule",
  pluralDisplayName: "Service Visit Schedules",
  description: "A proposed or confirmed scheduling entry for a vector-control service visit to a geographic zone, triggered by survey findings.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    targetZone: str(),
    scheduledDate: ts(),
    triggeringSurveyId: str(),
    priorityLevel: int(),
    status: str(),
    surveyLogId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutbreakSignal = defineObject({
  apiName: "OutbreakSignal",
  displayName: "Outbreak Signal",
  pluralDisplayName: "Outbreak Signals",
  description: "An escalation record generated when survey data indicates potential disease outbreak conditions requiring immediate public-health response.",
  primaryKeyPropertyApiName: "signalId",
  titlePropertyApiName: "signalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    signalId: str(),
    detectedAt: ts(),
    severityLevel: str(),
    affectedZone: str(),
    sourceSurveyId: str(),
    isEscalated: bool(),
    surveyLogId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record in the audit ledger documenting every governor-gated operation, decision, and human-approval event.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    operationType: str(),
    actorIdentity: str(),
    occurredAt: ts(),
    governorCheckResult: str(),
    isImmutable: bool(),
    surveyLogId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A configuration record defining the set of checks and constraints the public-health governor applies before allowing survey operations to proceed.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    checkCount: int(),
    isActive: bool(),
    lastModifiedAt: ts(),
    requiresHumanApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSurveyContainsReading = defineLink({
  apiName: "surveyContainsReading",
  one: {
    object: objVectorSurveyLog,
    metadata: {
      apiName: "readings",
      displayName: "readings",
      pluralDisplayName: "readings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnvironmentalReading,
    metadata: {
      apiName: "surveyLog",
      displayName: "surveyLog",
      pluralDisplayName: "surveyLog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "surveyLogId",
});

export const linkSurveyTriggersSchedule = defineLink({
  apiName: "surveyTriggersSchedule",
  one: {
    object: objVectorSurveyLog,
    metadata: {
      apiName: "schedules",
      displayName: "schedules",
      pluralDisplayName: "schedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceVisitSchedule,
    metadata: {
      apiName: "triggeringSurvey",
      displayName: "triggeringSurvey",
      pluralDisplayName: "triggeringSurvey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "surveyLogId",
});

export const linkSurveyEscalatesSignal = defineLink({
  apiName: "surveyEscalatesSignal",
  one: {
    object: objVectorSurveyLog,
    metadata: {
      apiName: "signals",
      displayName: "signals",
      pluralDisplayName: "signals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutbreakSignal,
    metadata: {
      apiName: "sourceSurvey",
      displayName: "sourceSurvey",
      pluralDisplayName: "sourceSurvey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "surveyLogId",
});

export const linkOperationRecordedInLedger = defineLink({
  apiName: "operationRecordedInLedger",
  one: {
    object: objVectorSurveyLog,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "surveyLogId",
});

export const linkPolicyGovernsOperation = defineLink({
  apiName: "policyGovernsOperation",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governedSurveys",
      displayName: "governedSurveys",
      pluralDisplayName: "governedSurveys",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVectorSurveyLog,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const actionLogEnvironmentalReading = defineCreateObjectAction({
  objectType: objEnvironmentalReading,
  apiName: "log-environmental-reading",
  displayName: "Log Environmental Reading",
  description: "Records a new sensor-grounded environmental reading from the survey robot, subject to governor verification before commit.",
  status: "active",
  parameterConfiguration: {
    readingId: reqStr(),
    sensorType: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateVectorSurveyLog = defineCreateObjectAction({
  objectType: objVectorSurveyLog,
  apiName: "create-vector-survey-log",
  displayName: "Create Vector Survey Log",
  description: "Initiates a new survey log entry aggregating readings from a completed field operation, routed through the governor decision pipeline.",
  status: "active",
  parameterConfiguration: {
    surveyLogId: reqStr(),
    surveyDate: reqTs(),
    surveyZone: reqStr(),
    totalReadings: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeServiceVisit = defineCreateObjectAction({
  objectType: objServiceVisitSchedule,
  apiName: "propose-service-visit",
  displayName: "Propose Service Visit",
  description: "Generates a proposed service visit schedule based on survey findings, requiring governor approval before confirmation.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    targetZone: reqStr(),
    scheduledDate: reqTs(),
    triggeringSurveyId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateOutbreakSignal = defineCreateObjectAction({
  objectType: objOutbreakSignal,
  apiName: "escalate-outbreak-signal",
  displayName: "Escalate Outbreak Signal",
  description: "Creates and escalates an outbreak signal when survey data indicates potential disease outbreak conditions.",
  status: "active",
  parameterConfiguration: {
    signalId: reqStr(),
    detectedAt: reqTs(),
    severityLevel: reqStr(),
    affectedZone: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Marks an audit ledger entry as immutable, preventing further modification and ensuring append-only integrity.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    operationType: reqStr(),
    actorIdentity: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Enables a governor policy configuration so that it governs subsequent survey operations.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    checkCount: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
