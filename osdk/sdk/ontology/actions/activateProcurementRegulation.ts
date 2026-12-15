import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateProcurementRegulation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actTitle: {
      displayName: 'ActTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvedDate: {
      displayName: 'ApprovedDate';
      multiplicity: false;
      nullable: false;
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
    generationYear: {
      displayName: 'GenerationYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Mark a regulation generation as the currently in-force version.
   */
  export interface Params {
    readonly actTitle: ActionParam.PrimitiveType<'string'>;

    readonly approvedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generationYear: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a regulation generation as the currently in-force version.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateProcurementRegulation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateProcurementRegulation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a regulation generation as the currently in-force version.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} approvedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} generationYear
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateProcurementRegulation extends ActionDefinition<activateProcurementRegulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateProcurementRegulation';
    description: 'Mark a regulation generation as the currently in-force version.';
    displayName: 'Activate Procurement Regulation';
    modifiedEntities: {
      ProcurementRegulation: {
        created: true;
        modified: false;
      };
    };
    parameters: activateProcurementRegulation.ParamsDefinition;
    rid: 'ri.action.activate-procurement-regulation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-procurement-regulation';

    signatures: activateProcurementRegulation.Signatures;
  };
  apiName: 'activateProcurementRegulation';
  type: 'action';
  unsanitizedApiName: 'activate-procurement-regulation';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateProcurementRegulation: activateProcurementRegulation = {
  apiName: 'activateProcurementRegulation',
  type: 'action',
  unsanitizedApiName: 'activate-procurement-regulation',
  osdkMetadata: $osdkMetadata,
};
