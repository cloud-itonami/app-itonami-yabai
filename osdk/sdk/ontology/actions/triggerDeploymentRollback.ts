import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerDeploymentRollback {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildStatus: {
      displayName: 'BuildStatus';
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
    deployedAt: {
      displayName: 'DeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    deploymentId: {
      displayName: 'DeploymentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deployStatus: {
      displayName: 'DeployStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    environment: {
      displayName: 'Environment';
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
    rollbackTriggered: {
      displayName: 'RollbackTriggered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Sets rollbackTriggered to true on a DeploymentRun and records the rollback initiation.
   */
  export interface Params {
    readonly buildStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly deploymentId: ActionParam.PrimitiveType<'string'>;

    readonly deployStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly environment: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rollbackTriggered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets rollbackTriggered to true on a DeploymentRun and records the rollback initiation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerDeploymentRollback.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerDeploymentRollback.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets rollbackTriggered to true on a DeploymentRun and records the rollback initiation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"string">} deploymentId
 * @param {ActionParam.PrimitiveType<"string">} [deployStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} environment
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [rollbackTriggered]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface triggerDeploymentRollback extends ActionDefinition<triggerDeploymentRollback.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerDeploymentRollback';
    description: 'Sets rollbackTriggered to true on a DeploymentRun and records the rollback initiation.';
    displayName: 'Trigger Deployment Rollback';
    modifiedEntities: {
      DeploymentRun: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerDeploymentRollback.ParamsDefinition;
    rid: 'ri.action.trigger-deployment-rollback';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-deployment-rollback';

    signatures: triggerDeploymentRollback.Signatures;
  };
  apiName: 'triggerDeploymentRollback';
  type: 'action';
  unsanitizedApiName: 'trigger-deployment-rollback';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerDeploymentRollback: triggerDeploymentRollback = {
  apiName: 'triggerDeploymentRollback',
  type: 'action',
  unsanitizedApiName: 'trigger-deployment-rollback',
  osdkMetadata: $osdkMetadata,
};
