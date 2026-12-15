import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PipelineRun } from './PipelineRun.js';
import type { EnforcementDecision } from './EnforcementDecision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WellbecomingRiskAssessment {
  export type PropertyKeys =
    | 'assessedAt'
    | 'assessmentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'likelihood'
    | 'mitigationStatus'
    | 'riskCategory'
    | 'severity'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly enforcementDecisions: EnforcementDecision.ObjectSet;
    readonly producingPipelineRun: $SingleLinkAccessor<PipelineRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessedAt'
     */
    readonly assessedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssessmentId'
     */
    readonly assessmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Likelihood'
     */
    readonly likelihood: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MitigationStatus'
     */
    readonly mitigationStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskCategory'
     */
    readonly riskCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Severity'
     */
    readonly severity: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WellbecomingRiskAssessment, WellbecomingRiskAssessment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WellbecomingRiskAssessment.Props = keyof WellbecomingRiskAssessment.Props,
  > = $Osdk.Instance<WellbecomingRiskAssessment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WellbecomingRiskAssessment.Props = keyof WellbecomingRiskAssessment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WellbecomingRiskAssessment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WellbecomingRiskAssessment';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WellbecomingRiskAssessment.ObjectSet;
    props: WellbecomingRiskAssessment.Props;
    linksType: WellbecomingRiskAssessment.Links;
    strictProps: WellbecomingRiskAssessment.StrictProps;
    requiredProps: 'entityId';
    apiName: 'WellbecomingRiskAssessment';
    description: 'A structured risk evaluation for a Yabai wellbecoming initiative, capturing severity, likelihood, and mitigation status.';
    displayName: 'Wellbecoming Risk Assessment';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      enforcementDecisions: $ObjectMetadata.Link<EnforcementDecision, true>;
      producingPipelineRun: $ObjectMetadata.Link<PipelineRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessedAt'
       */
      assessedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssessmentId'
       */
      assessmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Likelihood'
       */
      likelihood: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MitigationStatus'
       */
      mitigationStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskCategory'
       */
      riskCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Severity'
       */
      severity: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WellbecomingRiskAssessment';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const WellbecomingRiskAssessment = {
  type: 'object',
  apiName: 'WellbecomingRiskAssessment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WellbecomingRiskAssessment',
  },
} satisfies WellbecomingRiskAssessment & { internalDoNotUseMetadata: { rid: string } } as WellbecomingRiskAssessment;
