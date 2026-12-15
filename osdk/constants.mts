export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yabai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yabai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yabaiwellbecoming" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYabai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yabai Wellbecoming Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Yabai wellbecoming platform covering pipeline runs, risk assessments, enforcement decisions, entity records, and Kotodama governance artifacts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/yabai-wellbecoming-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PipelineRun": "entityId",
  "WellbecomingRiskAssessment": "entityId",
  "EnforcementDecision": "entityId",
  "EntityRecord": "entityId",
  "KotodamaArtifact": "entityId",
  "DeploymentRun": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-pipeline-run": {
    "objectType": "PipelineRun",
    "primaryKey": "entityId"
  },
  "complete-risk-assessment": {
    "objectType": "WellbecomingRiskAssessment",
    "primaryKey": "entityId"
  },
  "approve-enforcement-decision": {
    "objectType": "EnforcementDecision",
    "primaryKey": "entityId"
  },
  "deactivate-entity-record": {
    "objectType": "EntityRecord",
    "primaryKey": "entityId"
  },
  "publish-kotodama-artifact": {
    "objectType": "KotodamaArtifact",
    "primaryKey": "entityId"
  },
  "trigger-deployment-rollback": {
    "objectType": "DeploymentRun",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
