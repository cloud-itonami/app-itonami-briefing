<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-briefing — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-briefing-v1`
- **Display Name**: Briefing Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `briefingOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `briefingOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BriefingDocument` (PK: `entityId`) — A published briefing artifact produced by the CLJC model pipeline.
- `CiPipeline` (PK: `entityId`) — Continuous integration pipeline run associated with the briefing repository.
- `DependencyFloor` (PK: `entityId`) — A pinned dependency version floor ensuring deterministic builds.
- `ValidationRule` (PK: `entityId`) — A rule governing VALIDATE_ONLY or VALIDATE_AND_EXECUTE admission.
- `PagesEditor` (PK: `entityId`) — The local Pages editor artifact used to author and preview briefing content.
- `TestSuite` (PK: `entityId`) — A kotoba.test-compatible test suite run against the briefing model.
