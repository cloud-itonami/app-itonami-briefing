import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resetCiFailureCount {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consecutiveFailures: {
      displayName: 'ConsecutiveFailures';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastSuccessfulRun: {
      displayName: 'LastSuccessfulRun';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    runDurationSeconds: {
      displayName: 'RunDurationSeconds';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    triggerBranch: {
      displayName: 'TriggerBranch';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    workflowName: {
      displayName: 'WorkflowName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Resets the consecutive failure counter after a successful pipeline run.
   */
  export interface Params {
    readonly consecutiveFailures?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSuccessfulRun?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly runDurationSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly triggerBranch: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workflowName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Resets the consecutive failure counter after a successful pipeline run.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resetCiFailureCount.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resetCiFailureCount.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Resets the consecutive failure counter after a successful pipeline run.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [consecutiveFailures]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSuccessfulRun]
 * @param {ActionParam.PrimitiveType<"integer">} runDurationSeconds
 * @param {ActionParam.PrimitiveType<"string">} triggerBranch
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workflowName
 */
export interface resetCiFailureCount extends ActionDefinition<resetCiFailureCount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resetCiFailureCount';
    description: 'Resets the consecutive failure counter after a successful pipeline run.';
    displayName: 'Reset CI Failure Count';
    modifiedEntities: {
      CiPipeline: {
        created: true;
        modified: false;
      };
    };
    parameters: resetCiFailureCount.ParamsDefinition;
    rid: 'ri.action.reset-ci-failure-count';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reset-ci-failure-count';

    signatures: resetCiFailureCount.Signatures;
  };
  apiName: 'resetCiFailureCount';
  type: 'action';
  unsanitizedApiName: 'reset-ci-failure-count';
  osdkMetadata: typeof $osdkMetadata;
}

export const resetCiFailureCount: resetCiFailureCount = {
  apiName: 'resetCiFailureCount',
  type: 'action',
  unsanitizedApiName: 'reset-ci-failure-count',
  osdkMetadata: $osdkMetadata,
};
