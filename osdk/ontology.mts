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
  description: "Common governed interface for cloud-itonami/app-itonami-briefing under ADR-2608130100 and ADR-0093.",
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

export const objBriefingDocument = defineObject({
  apiName: "BriefingDocument",
  displayName: "Briefing Document",
  pluralDisplayName: "Briefing Documents",
  description: "A briefing artifact produced by the kotoba-lang/briefing model, representing a structured document ready for publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentTitle: str(),
    modelVersion: str(),
    isPublished: bool(),
    sectionCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationRule = defineObject({
  apiName: "ValidationRule",
  displayName: "Validation Rule",
  pluralDisplayName: "Validation Rules",
  description: "A rule defined in src/briefing/validate.cljk that constrains briefing model data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    ruleExpression: str(),
    severity: str(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestSuite = defineObject({
  apiName: "TestSuite",
  displayName: "Test Suite",
  pluralDisplayName: "Test Suites",
  description: "A kotoba.test-compatible test suite defined under the test/ directory, exercising briefing model logic.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suiteName: str(),
    testCount: int(),
    passRate: dbl(),
    lastRunAt: ts(),
    isPortable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCiPipeline = defineObject({
  apiName: "CiPipeline",
  displayName: "CI Pipeline",
  pluralDisplayName: "CI Pipelines",
  description: "A continuous-integration pipeline defined in .github/workflows/ci.yml that validates and tests the briefing model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workflowName: str(),
    triggerBranch: str(),
    runDurationSeconds: int(),
    consecutiveFailures: int(),
    lastSuccessfulRun: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDependencyFloor = defineObject({
  apiName: "DependencyFloor",
  displayName: "Dependency Floor",
  pluralDisplayName: "Dependency Floors",
  description: "A pinned dependency declaration in deps.edn that establishes an explicit minimum version floor for a kotoba-lang library.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    groupId: str(),
    artifactId: str(),
    pinnedSha: str(),
    isExplicitFloor: bool(),
    rationale: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPagesEditor = defineObject({
  apiName: "PagesEditor",
  displayName: "Pages Editor",
  pluralDisplayName: "Pages Editors",
  description: "The local Pages editor hosted at kotoba-lang.github.io/briefing/ that renders briefing documents without external redirects.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    editorUrl: str(),
    isLocalOnly: bool(),
    renderedDocumentCount: int(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBriefingDocumentValidatedBy = defineLink({
  apiName: "briefingDocumentValidatedBy",
  one: {
    object: objBriefingDocument,
    metadata: {
      apiName: "appliedRules",
      displayName: "appliedRules",
      pluralDisplayName: "appliedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidationRule,
    metadata: {
      apiName: "validatesDocuments",
      displayName: "validatesDocuments",
      pluralDisplayName: "validatesDocuments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTestSuiteCoversModel = defineLink({
  apiName: "testSuiteCoversModel",
  one: {
    object: objTestSuite,
    metadata: {
      apiName: "coveredDocuments",
      displayName: "coveredDocuments",
      pluralDisplayName: "coveredDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBriefingDocument,
    metadata: {
      apiName: "coveringSuites",
      displayName: "coveringSuites",
      pluralDisplayName: "coveringSuites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCiPipelineExecutesSuite = defineLink({
  apiName: "ciPipelineExecutesSuite",
  one: {
    object: objCiPipeline,
    metadata: {
      apiName: "executedSuites",
      displayName: "executedSuites",
      pluralDisplayName: "executedSuites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestSuite,
    metadata: {
      apiName: "executingPipeline",
      displayName: "executingPipeline",
      pluralDisplayName: "executingPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDependencyFloorGuardsPipeline = defineLink({
  apiName: "dependencyFloorGuardsPipeline",
  one: {
    object: objDependencyFloor,
    metadata: {
      apiName: "guardedPipelines",
      displayName: "guardedPipelines",
      pluralDisplayName: "guardedPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCiPipeline,
    metadata: {
      apiName: "guardingFloors",
      displayName: "guardingFloors",
      pluralDisplayName: "guardingFloors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPagesEditorRendersDocument = defineLink({
  apiName: "pagesEditorRendersDocument",
  one: {
    object: objPagesEditor,
    metadata: {
      apiName: "renderedDocuments",
      displayName: "renderedDocuments",
      pluralDisplayName: "renderedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBriefingDocument,
    metadata: {
      apiName: "renderingEditors",
      displayName: "renderingEditors",
      pluralDisplayName: "renderingEditors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishBriefingDocument = defineCreateObjectAction({
  objectType: objBriefingDocument,
  apiName: "publish-briefing-document",
  displayName: "Publish Briefing Document",
  description: "Marks a briefing document as published and triggers deployment to the Pages editor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentTitle: reqStr(),
    modelVersion: reqStr(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateValidationRule = defineCreateObjectAction({
  objectType: objValidationRule,
  apiName: "activate-validation-rule",
  displayName: "Activate Validation Rule",
  description: "Enables a validation rule so it is enforced during briefing model checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    ruleExpression: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunTestSuite = defineCreateObjectAction({
  objectType: objTestSuite,
  apiName: "run-test-suite",
  displayName: "Run Test Suite",
  description: "Executes a kotoba.test-compatible test suite and records the pass rate and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suiteName: reqStr(),
    testCount: reqInt(),
    passRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResetCiFailureCount = defineCreateObjectAction({
  objectType: objCiPipeline,
  apiName: "reset-ci-failure-count",
  displayName: "Reset CI Failure Count",
  description: "Resets the consecutive failure counter after a successful pipeline run.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workflowName: reqStr(),
    triggerBranch: reqStr(),
    runDurationSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteDependencyFloor = defineCreateObjectAction({
  objectType: objDependencyFloor,
  apiName: "promote-dependency-floor",
  displayName: "Promote Dependency Floor",
  description: "Updates the pinned SHA to a newer commit while maintaining the explicit floor guarantee.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    groupId: reqStr(),
    artifactId: reqStr(),
    pinnedSha: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployPagesEditor = defineCreateObjectAction({
  objectType: objPagesEditor,
  apiName: "deploy-pages-editor",
  displayName: "Deploy Pages Editor",
  description: "Triggers a deployment of the Pages editor with the latest briefing documents.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    editorUrl: reqStr(),
    isLocalOnly: reqBool(),
    renderedDocumentCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
