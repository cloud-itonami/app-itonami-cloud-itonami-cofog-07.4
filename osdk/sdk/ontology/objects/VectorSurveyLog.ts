import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EnvironmentalReading } from './EnvironmentalReading.js';
import type { ServiceVisitSchedule } from './ServiceVisitSchedule.js';
import type { OutbreakSignal } from './OutbreakSignal.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type { GovernorPolicy } from './GovernorPolicy.js';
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

export namespace VectorSurveyLog {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorDecision'
    | 'isApproved'
    | 'policyId'
    | 'riskAssessment'
    | 'surveyDate'
    | 'surveyLogId'
    | 'surveyZone'
    | 'totalReadings'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingPolicy: $SingleLinkAccessor<GovernorPolicy>;
    readonly ledgerEntries: AuditLedgerEntry.ObjectSet;
    readonly readings: EnvironmentalReading.ObjectSet;
    readonly schedules: ServiceVisitSchedule.ObjectSet;
    readonly signals: OutbreakSignal.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'GovernorDecision'
     */
    readonly governorDecision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsApproved'
     */
    readonly isApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyId'
     */
    readonly policyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskAssessment'
     */
    readonly riskAssessment: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurveyDate'
     */
    readonly surveyDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurveyLogId'
     */
    readonly surveyLogId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SurveyZone'
     */
    readonly surveyZone: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalReadings'
     */
    readonly totalReadings: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<VectorSurveyLog, VectorSurveyLog.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VectorSurveyLog.Props = keyof VectorSurveyLog.Props,
  > = $Osdk.Instance<VectorSurveyLog, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VectorSurveyLog.Props = keyof VectorSurveyLog.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VectorSurveyLog extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VectorSurveyLog';
  primaryKeyApiName: 'surveyLogId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VectorSurveyLog.ObjectSet;
    props: VectorSurveyLog.Props;
    linksType: VectorSurveyLog.Links;
    strictProps: VectorSurveyLog.StrictProps;
    requiredProps: 'surveyLogId';
    apiName: 'VectorSurveyLog';
    description: 'An append-only record of a completed vector-control survey operation, aggregating environmental readings and survey metadata under governor approval.';
    displayName: 'Vector Survey Log';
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
      governingPolicy: $ObjectMetadata.Link<GovernorPolicy, false>;
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      readings: $ObjectMetadata.Link<EnvironmentalReading, true>;
      schedules: $ObjectMetadata.Link<ServiceVisitSchedule, true>;
      signals: $ObjectMetadata.Link<OutbreakSignal, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'surveyLogId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'GovernorDecision'
       */
      governorDecision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsApproved'
       */
      isApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyId'
       */
      policyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskAssessment'
       */
      riskAssessment: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyDate'
       */
      surveyDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyLogId'
       */
      surveyLogId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyZone'
       */
      surveyZone: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalReadings'
       */
      totalReadings: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.VectorSurveyLog';
    status: 'ACTIVE';
    titleProperty: 'surveyLogId';
    type: 'object';
    visibility: undefined;
  };
}

export const VectorSurveyLog = {
  type: 'object',
  apiName: 'VectorSurveyLog',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'surveyLogId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VectorSurveyLog',
  },
} satisfies VectorSurveyLog & { internalDoNotUseMetadata: { rid: string } } as VectorSurveyLog;
