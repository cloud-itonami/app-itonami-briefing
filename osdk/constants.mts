export const REPO_FULL_NAME = "cloud-itonami/app-itonami-briefing" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-briefing-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.briefingontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiBriefing" as const;
export const ONTOLOGY_DISPLAY_NAME = "Briefing Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kotoba-lang/briefing CLJC model, its CI pipeline, dependency floors, validation rules, and Pages editor artifacts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "briefingOntologyToRepositoryAnchor",
    "fromObject": "BriefingDocument",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "briefingOntologyToCanonicalParent",
    "fromObject": "BriefingDocument",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/briefing-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BriefingDocument": "entityId",
  "CiPipeline": "entityId",
  "DependencyFloor": "entityId",
  "ValidationRule": "entityId",
  "PagesEditor": "entityId",
  "TestSuite": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-briefing-document": {
    "objectType": "BriefingDocument",
    "primaryKey": "entityId"
  },
  "promote-dependency-floor": {
    "objectType": "DependencyFloor",
    "primaryKey": "entityId"
  },
  "reset-ci-failure-count": {
    "objectType": "CiPipeline",
    "primaryKey": "entityId"
  },
  "run-test-suite": {
    "objectType": "TestSuite",
    "primaryKey": "entityId"
  },
  "deploy-pages-editor": {
    "objectType": "PagesEditor",
    "primaryKey": "entityId"
  },
  "activate-validation-rule": {
    "objectType": "ValidationRule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
