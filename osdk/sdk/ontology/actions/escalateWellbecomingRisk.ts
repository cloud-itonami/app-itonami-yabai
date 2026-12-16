import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateWellbecomingRisk {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    identifiedAt: {
      displayName: 'IdentifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    likelihoodEstimate: {
      displayName: 'LikelihoodEstimate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    mitigationActive: {
      displayName: 'MitigationActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    riskTitle: {
      displayName: 'RiskTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severityScore: {
      displayName: 'SeverityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Increases the severity score of a risk record and flags it for immediate policy review.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly likelihoodEstimate?: ActionParam.PrimitiveType<'double'> | null;

    readonly mitigationActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskCategory: ActionParam.PrimitiveType<'string'>;

    readonly riskTitle: ActionParam.PrimitiveType<'string'>;

    readonly severityScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Increases the severity score of a risk record and flags it for immediate policy review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateWellbecomingRisk.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateWellbecomingRisk.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Increases the severity score of a risk record and flags it for immediate policy review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [identifiedAt]
 * @param {ActionParam.PrimitiveType<"double">} [likelihoodEstimate]
 * @param {ActionParam.PrimitiveType<"boolean">} [mitigationActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} riskCategory
 * @param {ActionParam.PrimitiveType<"string">} riskTitle
 * @param {ActionParam.PrimitiveType<"double">} severityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateWellbecomingRisk extends ActionDefinition<escalateWellbecomingRisk.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateWellbecomingRisk';
    description: 'Increases the severity score of a risk record and flags it for immediate policy review.';
    displayName: 'Escalate Wellbecoming Risk';
    modifiedEntities: {
      WellbecomingRiskRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateWellbecomingRisk.ParamsDefinition;
    rid: 'ri.action.escalate-wellbecoming-risk';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-wellbecoming-risk';

    signatures: escalateWellbecomingRisk.Signatures;
  };
  apiName: 'escalateWellbecomingRisk';
  type: 'action';
  unsanitizedApiName: 'escalate-wellbecoming-risk';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateWellbecomingRisk: escalateWellbecomingRisk = {
  apiName: 'escalateWellbecomingRisk',
  type: 'action',
  unsanitizedApiName: 'escalate-wellbecoming-risk',
  osdkMetadata: $osdkMetadata,
};
