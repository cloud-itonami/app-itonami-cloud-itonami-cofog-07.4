import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateOutbreakSignal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedZone: {
      displayName: 'AffectedZone';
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
    detectedAt: {
      displayName: 'DetectedAt';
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
    isEscalated: {
      displayName: 'IsEscalated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signalId: {
      displayName: 'SignalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceSurveyId: {
      displayName: 'SourceSurveyId';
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
   * Creates and escalates an outbreak signal when survey data indicates potential disease outbreak conditions.
   */
  export interface Params {
    readonly affectedZone: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEscalated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'string'>;

    readonly signalId: ActionParam.PrimitiveType<'string'>;

    readonly sourceSurveyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly surveyLogId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates and escalates an outbreak signal when survey data indicates potential disease outbreak conditions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateOutbreakSignal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateOutbreakSignal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates and escalates an outbreak signal when survey data indicates potential disease outbreak conditions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} affectedZone
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEscalated]
 * @param {ActionParam.PrimitiveType<"string">} severityLevel
 * @param {ActionParam.PrimitiveType<"string">} signalId
 * @param {ActionParam.PrimitiveType<"string">} [sourceSurveyId]
 * @param {ActionParam.PrimitiveType<"string">} [surveyLogId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateOutbreakSignal extends ActionDefinition<escalateOutbreakSignal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateOutbreakSignal';
    description: 'Creates and escalates an outbreak signal when survey data indicates potential disease outbreak conditions.';
    displayName: 'Escalate Outbreak Signal';
    modifiedEntities: {
      OutbreakSignal: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateOutbreakSignal.ParamsDefinition;
    rid: 'ri.action.escalate-outbreak-signal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-outbreak-signal';

    signatures: escalateOutbreakSignal.Signatures;
  };
  apiName: 'escalateOutbreakSignal';
  type: 'action';
  unsanitizedApiName: 'escalate-outbreak-signal';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateOutbreakSignal: escalateOutbreakSignal = {
  apiName: 'escalateOutbreakSignal',
  type: 'action',
  unsanitizedApiName: 'escalate-outbreak-signal',
  osdkMetadata: $osdkMetadata,
};
