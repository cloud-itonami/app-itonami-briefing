import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteDependencyFloor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    groupId: {
      displayName: 'GroupId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isExplicitFloor: {
      displayName: 'IsExplicitFloor';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pinnedSha: {
      displayName: 'PinnedSha';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Updates the pinned SHA to a newer commit while maintaining the explicit floor guarantee.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly groupId: ActionParam.PrimitiveType<'string'>;

    readonly isExplicitFloor?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pinnedSha: ActionParam.PrimitiveType<'string'>;

    readonly rationale?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the pinned SHA to a newer commit while maintaining the explicit floor guarantee.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteDependencyFloor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteDependencyFloor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the pinned SHA to a newer commit while maintaining the explicit floor guarantee.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} groupId
 * @param {ActionParam.PrimitiveType<"boolean">} [isExplicitFloor]
 * @param {ActionParam.PrimitiveType<"string">} pinnedSha
 * @param {ActionParam.PrimitiveType<"string">} [rationale]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteDependencyFloor extends ActionDefinition<promoteDependencyFloor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteDependencyFloor';
    description: 'Updates the pinned SHA to a newer commit while maintaining the explicit floor guarantee.';
    displayName: 'Promote Dependency Floor';
    modifiedEntities: {
      DependencyFloor: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteDependencyFloor.ParamsDefinition;
    rid: 'ri.action.promote-dependency-floor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-dependency-floor';

    signatures: promoteDependencyFloor.Signatures;
  };
  apiName: 'promoteDependencyFloor';
  type: 'action';
  unsanitizedApiName: 'promote-dependency-floor';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteDependencyFloor: promoteDependencyFloor = {
  apiName: 'promoteDependencyFloor',
  type: 'action',
  unsanitizedApiName: 'promote-dependency-floor',
  osdkMetadata: $osdkMetadata,
};
