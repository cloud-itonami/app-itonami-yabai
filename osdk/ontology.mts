import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-yabai under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPipelineRun = defineObject({
  apiName: "PipelineRun",
  displayName: "Pipeline Run",
  pluralDisplayName: "Pipeline Runs",
  description: "A single execution of the Yabai data pipeline, tracking status, duration, and outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runId: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    durationSeconds: int(),
    triggeredBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWellbecomingRiskAssessment = defineObject({
  apiName: "WellbecomingRiskAssessment",
  displayName: "Wellbecoming Risk Assessment",
  pluralDisplayName: "Wellbecoming Risk Assessments",
  description: "A structured risk evaluation for a Yabai wellbecoming initiative, capturing severity, likelihood, and mitigation status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentId: str(),
    riskCategory: str(),
    severity: int(),
    likelihood: dbl(),
    mitigationStatus: str(),
    assessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnforcementDecision = defineObject({
  apiName: "EnforcementDecision",
  displayName: "Enforcement Decision",
  pluralDisplayName: "Enforcement Decisions",
  description: "An ADR-backed enforcement decision governing Yabai platform behavior, including rationale and approval chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    adrReference: str(),
    decisionStatus: str(),
    decidedAt: ts(),
    isBinding: bool(),
    rationale: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEntityRecord = defineObject({
  apiName: "EntityRecord",
  displayName: "Entity Record",
  pluralDisplayName: "Entity Records",
  description: "A content entity stored in the Yabai knowledge graph, representing a domain object with typed properties.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityType: str(),
    schemaVersion: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaArtifact = defineObject({
  apiName: "KotodamaArtifact",
  displayName: "Kotodama Artifact",
  pluralDisplayName: "Kotodama Artifacts",
  description: "A Kotodama S-form governance artifact (e.g., kotodama.jsonld) that defines ontology constraints and invariants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactId: str(),
    artifactType: str(),
    waveNumber: int(),
    language: str(),
    isPublished: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentRun = defineObject({
  apiName: "DeploymentRun",
  displayName: "Deployment Run",
  pluralDisplayName: "Deployment Runs",
  description: "A Wrangler-based deployment execution for the Yabai appview, tracking build and deploy stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentId: str(),
    environment: str(),
    buildStatus: str(),
    deployStatus: str(),
    deployedAt: ts(),
    rollbackTriggered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPipelineRunProducesRiskAssessment = defineLink({
  apiName: "pipelineRunProducesRiskAssessment",
  one: {
    object: objPipelineRun,
    metadata: {
      apiName: "riskAssessments",
      displayName: "riskAssessments",
      pluralDisplayName: "riskAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWellbecomingRiskAssessment,
    metadata: {
      apiName: "producingPipelineRun",
      displayName: "producingPipelineRun",
      pluralDisplayName: "producingPipelineRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRiskAssessmentInformsEnforcement = defineLink({
  apiName: "riskAssessmentInformsEnforcement",
  one: {
    object: objWellbecomingRiskAssessment,
    metadata: {
      apiName: "enforcementDecisions",
      displayName: "enforcementDecisions",
      pluralDisplayName: "enforcementDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnforcementDecision,
    metadata: {
      apiName: "informingRiskAssessment",
      displayName: "informingRiskAssessment",
      pluralDisplayName: "informingRiskAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityRecordReferencedByEnforcement = defineLink({
  apiName: "entityRecordReferencedByEnforcement",
  one: {
    object: objEntityRecord,
    metadata: {
      apiName: "enforcementDecisions",
      displayName: "enforcementDecisions",
      pluralDisplayName: "enforcementDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnforcementDecision,
    metadata: {
      apiName: "referencedEntityRecords",
      displayName: "referencedEntityRecords",
      pluralDisplayName: "referencedEntityRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotodamaArtifactGovernsEntityRecord = defineLink({
  apiName: "kotodamaArtifactGovernsEntityRecord",
  one: {
    object: objKotodamaArtifact,
    metadata: {
      apiName: "governedEntityRecords",
      displayName: "governedEntityRecords",
      pluralDisplayName: "governedEntityRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEntityRecord,
    metadata: {
      apiName: "governingKotodamaArtifact",
      displayName: "governingKotodamaArtifact",
      pluralDisplayName: "governingKotodamaArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentRunValidatedByPipelineRun = defineLink({
  apiName: "deploymentRunValidatedByPipelineRun",
  one: {
    object: objDeploymentRun,
    metadata: {
      apiName: "validationPipelineRuns",
      displayName: "validationPipelineRuns",
      pluralDisplayName: "validationPipelineRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineRun,
    metadata: {
      apiName: "validatingDeploymentRun",
      displayName: "validatingDeploymentRun",
      pluralDisplayName: "validatingDeploymentRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiatePipelineRun = defineCreateObjectAction({
  objectType: objPipelineRun,
  apiName: "initiate-pipeline-run",
  displayName: "Initiate Pipeline Run",
  description: "Creates a new PipelineRun record and sets status to 'running' with the current timestamp as startedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteRiskAssessment = defineCreateObjectAction({
  objectType: objWellbecomingRiskAssessment,
  apiName: "complete-risk-assessment",
  displayName: "Complete Risk Assessment",
  description: "Updates a WellbecomingRiskAssessment to set mitigationStatus to 'resolved' and records the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentId: reqStr(),
    riskCategory: reqStr(),
    severity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveEnforcementDecision = defineCreateObjectAction({
  objectType: objEnforcementDecision,
  apiName: "approve-enforcement-decision",
  displayName: "Approve Enforcement Decision",
  description: "Transitions an EnforcementDecision from 'proposed' to 'approved', sets isBinding to true, and records decidedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    adrReference: reqStr(),
    decisionStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateEntityRecord = defineCreateObjectAction({
  objectType: objEntityRecord,
  apiName: "deactivate-entity-record",
  displayName: "Deactivate Entity Record",
  description: "Sets isActive to false on an EntityRecord and updates the updatedAt timestamp to mark deactivation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entityType: reqStr(),
    schemaVersion: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishKotodamaArtifact = defineCreateObjectAction({
  objectType: objKotodamaArtifact,
  apiName: "publish-kotodama-artifact",
  displayName: "Publish Kotodama Artifact",
  description: "Sets isPublished to true on a KotodamaArtifact and records the publishedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactId: reqStr(),
    artifactType: reqStr(),
    waveNumber: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerDeploymentRollback = defineCreateObjectAction({
  objectType: objDeploymentRun,
  apiName: "trigger-deployment-rollback",
  displayName: "Trigger Deployment Rollback",
  description: "Sets rollbackTriggered to true on a DeploymentRun and records the rollback initiation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentId: reqStr(),
    environment: reqStr(),
    buildStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
