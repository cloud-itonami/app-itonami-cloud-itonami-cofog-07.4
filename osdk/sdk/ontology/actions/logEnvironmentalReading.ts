import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logEnvironmentalReading {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    geographicZone: {
      displayName: 'GeographicZone';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    readingId: {
      displayName: 'ReadingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sensorType: {
      displayName: 'SensorType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surveyLogId: {
      displayName: 'SurveyLogId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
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
   * Records a new sensor-grounded environmental reading from the survey robot, subject to governor verification before commit.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly geographicZone?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredValue: ActionParam.PrimitiveType<'double'>;

    readonly readingId: ActionParam.PrimitiveType<'string'>;

    readonly sensorType: ActionParam.PrimitiveType<'string'>;

    readonly surveyLogId?: ActionParam.PrimitiveType<'string'> | null;

    readonly unitOfMeasure: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new sensor-grounded environmental reading from the survey robot, subject to governor verification before commit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logEnvironmentalReading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logEnvironmentalReading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new sensor-grounded environmental reading from the survey robot, subject to governor verification before commit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [geographicZone]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"double">} measuredValue
 * @param {ActionParam.PrimitiveType<"string">} readingId
 * @param {ActionParam.PrimitiveType<"string">} sensorType
 * @param {ActionParam.PrimitiveType<"string">} [surveyLogId]
 * @param {ActionParam.PrimitiveType<"string">} unitOfMeasure
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logEnvironmentalReading extends ActionDefinition<logEnvironmentalReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logEnvironmentalReading';
    description: 'Records a new sensor-grounded environmental reading from the survey robot, subject to governor verification before commit.';
    displayName: 'Log Environmental Reading';
    modifiedEntities: {
      EnvironmentalReading: {
        created: true;
        modified: false;
      };
    };
    parameters: logEnvironmentalReading.ParamsDefinition;
    rid: 'ri.action.log-environmental-reading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-environmental-reading';

    signatures: logEnvironmentalReading.Signatures;
  };
  apiName: 'logEnvironmentalReading';
  type: 'action';
  unsanitizedApiName: 'log-environmental-reading';
  osdkMetadata: typeof $osdkMetadata;
}

export const logEnvironmentalReading: logEnvironmentalReading = {
  apiName: 'logEnvironmentalReading',
  type: 'action',
  unsanitizedApiName: 'log-environmental-reading',
  osdkMetadata: $osdkMetadata,
};
