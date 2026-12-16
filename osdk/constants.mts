export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yabai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yabai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yabaiwellbecominggovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYabai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yabai Wellbecoming Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Yabai pipeline enforcement, risk management, and WASM appview deployment lifecycle within the Itonami product wave." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "yabaiWellbecomingGovernanceToRepositoryAnchor",
    "fromObject": "YabaiPipelineRun",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "yabaiWellbecomingGovernanceToCanonicalParent",
    "fromObject": "YabaiPipelineRun",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 8 as const;
export const SDK_PACKAGE_NAME = "@itonami/yabai-wellbecoming-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "YabaiPipelineRun": "entityId",
  "WellbecomingRiskRecord": "entityId",
  "EnforcementPolicy": "entityId",
  "WasmAppviewBuild": "entityId",
  "KotodamaEntity": "entityId",
  "MigrationTask": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "admit-pipeline-run": {
    "objectType": "YabaiPipelineRun",
    "primaryKey": "entityId"
  },
  "escalate-wellbecoming-risk": {
    "objectType": "WellbecomingRiskRecord",
    "primaryKey": "entityId"
  },
  "activate-enforcement-policy": {
    "objectType": "EnforcementPolicy",
    "primaryKey": "entityId"
  },
  "promote-wasm-build": {
    "objectType": "WasmAppviewBuild",
    "primaryKey": "entityId"
  },
  "publish-kotodama-entity": {
    "objectType": "KotodamaEntity",
    "primaryKey": "entityId"
  },
  "complete-migration-task": {
    "objectType": "MigrationTask",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
