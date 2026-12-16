import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objYabaiPipelineRun = defineObject({
  apiName: "YabaiPipelineRun",
  displayName: "Yabai Pipeline Run",
  pluralDisplayName: "Yabai Pipeline Runs",
  description: "A single governed execution of the Yabai CI/CD pipeline, tracking admission mode, validation digest, and outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runId: str(),
    startedAt: ts(),
    completedAt: ts(),
    outcomeStatus: str(),
    retryCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWellbecomingRiskRecord = defineObject({
  apiName: "WellbecomingRiskRecord",
  displayName: "Wellbecoming Risk Record",
  pluralDisplayName: "Wellbecoming Risk Records",
  description: "A tracked risk item from the Yabai wellbecoming risk design document, with severity and mitigation status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    riskTitle: str(),
    riskCategory: str(),
    severityScore: dbl(),
    likelihoodEstimate: dbl(),
    mitigationActive: bool(),
    identifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnforcementPolicy = defineObject({
  apiName: "EnforcementPolicy",
  displayName: "Enforcement Policy",
  pluralDisplayName: "Enforcement Policys",
  description: "An ADR-backed enforcement policy governing Yabai admission, egress, and execution constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    adrReference: str(),
    enforcementLevel: str(),
    egressAllowed: bool(),
    effectiveFrom: ts(),
    effectiveUntil: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmAppviewBuild = defineObject({
  apiName: "WasmAppviewBuild",
  displayName: "WASM Appview Build",
  pluralDisplayName: "WASM Appview Builds",
  description: "A compiled WASM artifact for the Yabai appview, tracking build provenance and deployment target.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buildId: str(),
    sourceCommitSha: str(),
    targetPlatform: str(),
    artifactSizeBytes: int(),
    buildTimestamp: ts(),
    wranglerDeployed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaEntity = defineObject({
  apiName: "KotodamaEntity",
  displayName: "Kotodama Entity",
  pluralDisplayName: "Kotodama Entitys",
  description: "A governed content entity from the Kotodama knowledge graph, representing a domain concept or artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityLabel: str(),
    entityType: str(),
    schemaVersion: str(),
    lastModifiedAt: ts(),
    isPublished: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationTask = defineObject({
  apiName: "MigrationTask",
  displayName: "Migration Task",
  pluralDisplayName: "Migration Tasks",
  description: "A tracked migration task from MIGRATION-TODO.md, representing work needed to complete the Yabai wave transition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskTitle: str(),
    taskStatus: str(),
    priorityRank: int(),
    estimatedHours: dbl(),
    assignedTo: str(),
    dueDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPipelineRunExecutedUnderPolicy = defineLink({
  apiName: "pipelineRunExecutedUnderPolicy",
  one: {
    object: objYabaiPipelineRun,
    metadata: {
      apiName: "policyApplied",
      displayName: "policyApplied",
      pluralDisplayName: "policyApplied",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnforcementPolicy,
    metadata: {
      apiName: "governedRuns",
      displayName: "governedRuns",
      pluralDisplayName: "governedRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRiskRecordMitigatedByPolicy = defineLink({
  apiName: "riskRecordMitigatedByPolicy",
  one: {
    object: objWellbecomingRiskRecord,
    metadata: {
      apiName: "mitigatingPolicy",
      displayName: "mitigatingPolicy",
      pluralDisplayName: "mitigatingPolicy",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnforcementPolicy,
    metadata: {
      apiName: "mitigatedRisks",
      displayName: "mitigatedRisks",
      pluralDisplayName: "mitigatedRisks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWasmBuildValidatedByPipeline = defineLink({
  apiName: "wasmBuildValidatedByPipeline",
  one: {
    object: objWasmAppviewBuild,
    metadata: {
      apiName: "validatingRun",
      displayName: "validatingRun",
      pluralDisplayName: "validatingRun",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYabaiPipelineRun,
    metadata: {
      apiName: "validatedBuilds",
      displayName: "validatedBuilds",
      pluralDisplayName: "validatedBuilds",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotodamaEntityReferencedByRisk = defineLink({
  apiName: "kotodamaEntityReferencedByRisk",
  one: {
    object: objWellbecomingRiskRecord,
    metadata: {
      apiName: "referencedEntity",
      displayName: "referencedEntity",
      pluralDisplayName: "referencedEntity",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaEntity,
    metadata: {
      apiName: "referencingRisks",
      displayName: "referencingRisks",
      pluralDisplayName: "referencingRisks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationTaskTrackedByPipeline = defineLink({
  apiName: "migrationTaskTrackedByPipeline",
  one: {
    object: objMigrationTask,
    metadata: {
      apiName: "trackingRun",
      displayName: "trackingRun",
      pluralDisplayName: "trackingRun",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYabaiPipelineRun,
    metadata: {
      apiName: "trackedTasks",
      displayName: "trackedTasks",
      pluralDisplayName: "trackedTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "yabaiWellbecomingGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "yabaiWellbecomingGovernanceGovernedRecords",
      displayName: "yabaiWellbecomingGovernanceGovernedRecords",
      pluralDisplayName: "yabaiWellbecomingGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYabaiPipelineRun,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "yabaiWellbecomingGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "yabaiWellbecomingGovernanceDomainItems",
      displayName: "yabaiWellbecomingGovernanceDomainItems",
      pluralDisplayName: "yabaiWellbecomingGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYabaiPipelineRun,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAdmitPipelineRun = defineCreateObjectAction({
  objectType: objYabaiPipelineRun,
  apiName: "admit-pipeline-run",
  displayName: "Admit Pipeline Run",
  description: "Creates a new pipeline run record with VALIDATE_ONLY admission and computes the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateWellbecomingRisk = defineCreateObjectAction({
  objectType: objWellbecomingRiskRecord,
  apiName: "escalate-wellbecoming-risk",
  displayName: "Escalate Wellbecoming Risk",
  description: "Increases the severity score of a risk record and flags it for immediate policy review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    riskTitle: reqStr(),
    riskCategory: reqStr(),
    severityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateEnforcementPolicy = defineCreateObjectAction({
  objectType: objEnforcementPolicy,
  apiName: "activate-enforcement-policy",
  displayName: "Activate Enforcement Policy",
  description: "Sets an enforcement policy to active with a computed effectiveFrom timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    adrReference: reqStr(),
    enforcementLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteWasmBuild = defineCreateObjectAction({
  objectType: objWasmAppviewBuild,
  apiName: "promote-wasm-build",
  displayName: "Promote WASM Build",
  description: "Marks a WASM build as Wrangler-deployed after E2E validation passes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buildId: reqStr(),
    sourceCommitSha: reqStr(),
    targetPlatform: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishKotodamaEntity = defineCreateObjectAction({
  objectType: objKotodamaEntity,
  apiName: "publish-kotodama-entity",
  displayName: "Publish Kotodama Entity",
  description: "Sets a Kotodama entity to published status and stamps the lastModifiedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entityLabel: reqStr(),
    entityType: reqStr(),
    schemaVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMigrationTask = defineCreateObjectAction({
  objectType: objMigrationTask,
  apiName: "complete-migration-task",
  displayName: "Complete Migration Task",
  description: "Marks a migration task as DONE and records the completedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskTitle: reqStr(),
    taskStatus: reqStr(),
    priorityRank: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
