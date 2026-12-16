<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-yabai — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-yabai-v1`
- **Display Name**: Yabai Wellbecoming Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yabaiWellbecomingGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yabaiWellbecomingGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `YabaiPipelineRun` (PK: `entityId`) — A single governed execution of the Yabai CI/CD pipeline, tracking admission mode, validation digest, and outcome.
- `WellbecomingRiskRecord` (PK: `entityId`) — A tracked risk item from the Yabai wellbecoming risk design document, with severity and mitigation status.
- `EnforcementPolicy` (PK: `entityId`) — An ADR-backed enforcement policy governing Yabai admission, egress, and execution constraints.
- `WasmAppviewBuild` (PK: `entityId`) — A compiled WASM artifact for the Yabai appview, tracking build provenance and deployment target.
- `KotodamaEntity` (PK: `entityId`) — A governed content entity from the Kotodama knowledge graph, representing a domain concept or artifact.
- `MigrationTask` (PK: `entityId`) — A tracked migration task from MIGRATION-TODO.md, representing work needed to complete the Yabai wave transition.
