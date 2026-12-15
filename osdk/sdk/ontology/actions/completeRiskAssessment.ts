import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeRiskAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessedAt: {
      displayName: 'AssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assessmentId: {
      displayName: 'AssessmentId';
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
    likelihood: {
      displayName: 'Likelihood';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    mitigationStatus: {
      displayName: 'MitigationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riskCategory: {
      displayName: 'RiskCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Updates a WellbecomingRiskAssessment to set mitigationStatus to 'resolved' and records the completion timestamp.
   */
  export interface Params {
    readonly assessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly likelihood?: ActionParam.PrimitiveType<'double'> | null;

    readonly mitigationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskCategory: ActionParam.PrimitiveType<'string'>;

    readonly severity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates a WellbecomingRiskAssessment to set mitigationStatus to 'resolved' and records the completion timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeRiskAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeRiskAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates a WellbecomingRiskAssessment to set mitigationStatus to 'resolved' and records the completion timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessedAt]
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [likelihood]
 * @param {ActionParam.PrimitiveType<"string">} [mitigationStatus]
 * @param {ActionParam.PrimitiveType<"string">} riskCategory
 * @param {ActionParam.PrimitiveType<"integer">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeRiskAssessment extends ActionDefinition<completeRiskAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeRiskAssessment';
    description: "Updates a WellbecomingRiskAssessment to set mitigationStatus to 'resolved' and records the completion timestamp.";
    displayName: 'Complete Risk Assessment';
    modifiedEntities: {
      WellbecomingRiskAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: completeRiskAssessment.ParamsDefinition;
    rid: 'ri.action.complete-risk-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-risk-assessment';

    signatures: completeRiskAssessment.Signatures;
  };
  apiName: 'completeRiskAssessment';
  type: 'action';
  unsanitizedApiName: 'complete-risk-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeRiskAssessment: completeRiskAssessment = {
  apiName: 'completeRiskAssessment',
  type: 'action',
  unsanitizedApiName: 'complete-risk-assessment',
  osdkMetadata: $osdkMetadata,
};
