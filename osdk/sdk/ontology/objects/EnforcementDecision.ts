import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WellbecomingRiskAssessment } from './WellbecomingRiskAssessment.js';
import type { EntityRecord } from './EntityRecord.js';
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

export namespace EnforcementDecision {
  export type PropertyKeys =
    | 'adrReference'
    | 'createdAt'
    | 'decidedAt'
    | 'decisionId'
    | 'decisionStatus'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isBinding'
    | 'rationale'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly informingRiskAssessment: $SingleLinkAccessor<WellbecomingRiskAssessment>;
    readonly referencedEntityRecords: $SingleLinkAccessor<EntityRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdrReference'
     */
    readonly adrReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecidedAt'
     */
    readonly decidedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionStatus'
     */
    readonly decisionStatus: $PropType['string'] | undefined;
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
     *   display name: 'IsBinding'
     */
    readonly isBinding: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Rationale'
     */
    readonly rationale: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EnforcementDecision, EnforcementDecision.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EnforcementDecision.Props = keyof EnforcementDecision.Props,
  > = $Osdk.Instance<EnforcementDecision, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EnforcementDecision.Props = keyof EnforcementDecision.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EnforcementDecision extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EnforcementDecision';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EnforcementDecision.ObjectSet;
    props: EnforcementDecision.Props;
    linksType: EnforcementDecision.Links;
    strictProps: EnforcementDecision.StrictProps;
    requiredProps: 'entityId';
    apiName: 'EnforcementDecision';
    description: 'An ADR-backed enforcement decision governing Yabai platform behavior, including rationale and approval chain.';
    displayName: 'Enforcement Decision';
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
      informingRiskAssessment: $ObjectMetadata.Link<WellbecomingRiskAssessment, false>;
      referencedEntityRecords: $ObjectMetadata.Link<EntityRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdrReference'
       */
      adrReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecidedAt'
       */
      decidedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionStatus'
       */
      decisionStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsBinding'
       */
      isBinding: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Rationale'
       */
      rationale: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EnforcementDecision';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const EnforcementDecision = {
  type: 'object',
  apiName: 'EnforcementDecision',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EnforcementDecision',
  },
} satisfies EnforcementDecision & { internalDoNotUseMetadata: { rid: string } } as EnforcementDecision;
