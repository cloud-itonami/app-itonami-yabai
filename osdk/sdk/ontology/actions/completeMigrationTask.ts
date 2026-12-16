import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeMigrationTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedTo: {
      displayName: 'AssignedTo';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dueDate: {
      displayName: 'DueDate';
      multiplicity: false;
      nullable: true;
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
    estimatedHours: {
      displayName: 'EstimatedHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    priorityRank: {
      displayName: 'PriorityRank';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    taskStatus: {
      displayName: 'TaskStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskTitle: {
      displayName: 'TaskTitle';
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
  };

  /**
   * Marks a migration task as DONE and records the completedAt timestamp.
   */
  export interface Params {
    readonly assignedTo?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dueDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly priorityRank: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly taskStatus: ActionParam.PrimitiveType<'string'>;

    readonly taskTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a migration task as DONE and records the completedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeMigrationTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeMigrationTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a migration task as DONE and records the completedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignedTo]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [dueDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [estimatedHours]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} priorityRank
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} taskStatus
 * @param {ActionParam.PrimitiveType<"string">} taskTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeMigrationTask extends ActionDefinition<completeMigrationTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeMigrationTask';
    description: 'Marks a migration task as DONE and records the completedAt timestamp.';
    displayName: 'Complete Migration Task';
    modifiedEntities: {
      MigrationTask: {
        created: true;
        modified: false;
      };
    };
    parameters: completeMigrationTask.ParamsDefinition;
    rid: 'ri.action.complete-migration-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-migration-task';

    signatures: completeMigrationTask.Signatures;
  };
  apiName: 'completeMigrationTask';
  type: 'action';
  unsanitizedApiName: 'complete-migration-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeMigrationTask: completeMigrationTask = {
  apiName: 'completeMigrationTask',
  type: 'action',
  unsanitizedApiName: 'complete-migration-task',
  osdkMetadata: $osdkMetadata,
};
