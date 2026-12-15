export const REPO_FULL_NAME = "cloud-itonami/app-itonami-briefing" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-briefing-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamibriefing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiBriefing" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Briefing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kotoba-lang/briefing portable CLJC model, covering briefing documents, validation rules, test suites, and CI pipeline artifacts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-briefing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BriefingDocument": "entityId",
  "ValidationRule": "entityId",
  "TestSuite": "entityId",
  "CiPipeline": "entityId",
  "DependencyFloor": "entityId",
  "PagesEditor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-briefing-document": {
    "objectType": "BriefingDocument",
    "primaryKey": "entityId"
  },
  "activate-validation-rule": {
    "objectType": "ValidationRule",
    "primaryKey": "entityId"
  },
  "run-test-suite": {
    "objectType": "TestSuite",
    "primaryKey": "entityId"
  },
  "reset-ci-failure-count": {
    "objectType": "CiPipeline",
    "primaryKey": "entityId"
  },
  "promote-dependency-floor": {
    "objectType": "DependencyFloor",
    "primaryKey": "entityId"
  },
  "deploy-pages-editor": {
    "objectType": "PagesEditor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
