import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeServiceVisit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    priorityLevel: {
      displayName: 'PriorityLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    surveyLogId: {
      displayName: 'SurveyLogId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetZone: {
      displayName: 'TargetZone';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triggeringSurveyId: {
      displayName: 'TriggeringSurveyId';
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
   * Generates a proposed service visit schedule based on survey findings, requiring governor approval before confirmation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly priorityLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly scheduleId: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly surveyLogId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetZone: ActionParam.PrimitiveType<'string'>;

    readonly triggeringSurveyId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a proposed service visit schedule based on survey findings, requiring governor approval before confirmation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeServiceVisit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeServiceVisit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a proposed service visit schedule based on survey findings, requiring governor approval before confirmation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [priorityLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"string">} scheduleId
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"string">} [surveyLogId]
 * @param {ActionParam.PrimitiveType<"string">} targetZone
 * @param {ActionParam.PrimitiveType<"string">} triggeringSurveyId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeServiceVisit extends ActionDefinition<proposeServiceVisit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeServiceVisit';
    description: 'Generates a proposed service visit schedule based on survey findings, requiring governor approval before confirmation.';
    displayName: 'Propose Service Visit';
    modifiedEntities: {
      ServiceVisitSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeServiceVisit.ParamsDefinition;
    rid: 'ri.action.propose-service-visit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-service-visit';

    signatures: proposeServiceVisit.Signatures;
  };
  apiName: 'proposeServiceVisit';
  type: 'action';
  unsanitizedApiName: 'propose-service-visit';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeServiceVisit: proposeServiceVisit = {
  apiName: 'proposeServiceVisit',
  type: 'action',
  unsanitizedApiName: 'propose-service-visit',
  osdkMetadata: $osdkMetadata,
};
