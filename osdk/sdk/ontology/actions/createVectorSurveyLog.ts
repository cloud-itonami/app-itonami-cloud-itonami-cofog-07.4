import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createVectorSurveyLog {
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
    governorDecision: {
      displayName: 'GovernorDecision';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riskAssessment: {
      displayName: 'RiskAssessment';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    surveyDate: {
      displayName: 'SurveyDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    surveyLogId: {
      displayName: 'SurveyLogId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surveyZone: {
      displayName: 'SurveyZone';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalReadings: {
      displayName: 'TotalReadings';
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
   * Initiates a new survey log entry aggregating readings from a completed field operation, routed through the governor decision pipeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorDecision?: ActionParam.PrimitiveType<'string'> | null;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly policyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskAssessment?: ActionParam.PrimitiveType<'string'> | null;

    readonly surveyDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly surveyLogId: ActionParam.PrimitiveType<'string'>;

    readonly surveyZone: ActionParam.PrimitiveType<'string'>;

    readonly totalReadings: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new survey log entry aggregating readings from a completed field operation, routed through the governor decision pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createVectorSurveyLog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createVectorSurveyLog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new survey log entry aggregating readings from a completed field operation, routed through the governor decision pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorDecision]
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} [policyId]
 * @param {ActionParam.PrimitiveType<"string">} [riskAssessment]
 * @param {ActionParam.PrimitiveType<"timestamp">} surveyDate
 * @param {ActionParam.PrimitiveType<"string">} surveyLogId
 * @param {ActionParam.PrimitiveType<"string">} surveyZone
 * @param {ActionParam.PrimitiveType<"integer">} totalReadings
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createVectorSurveyLog extends ActionDefinition<createVectorSurveyLog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createVectorSurveyLog';
    description: 'Initiates a new survey log entry aggregating readings from a completed field operation, routed through the governor decision pipeline.';
    displayName: 'Create Vector Survey Log';
    modifiedEntities: {
      VectorSurveyLog: {
        created: true;
        modified: false;
      };
    };
    parameters: createVectorSurveyLog.ParamsDefinition;
    rid: 'ri.action.create-vector-survey-log';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-vector-survey-log';

    signatures: createVectorSurveyLog.Signatures;
  };
  apiName: 'createVectorSurveyLog';
  type: 'action';
  unsanitizedApiName: 'create-vector-survey-log';
  osdkMetadata: typeof $osdkMetadata;
}

export const createVectorSurveyLog: createVectorSurveyLog = {
  apiName: 'createVectorSurveyLog',
  type: 'action',
  unsanitizedApiName: 'create-vector-survey-log',
  osdkMetadata: $osdkMetadata,
};
