import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceInvestmentGate {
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
    maxForeignOwnershipPct: {
      displayName: 'MaxForeignOwnershipPct';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    minCapitalThreshold: {
      displayName: 'MinCapitalThreshold';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    restrictionLevel: {
      displayName: 'RestrictionLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sectorName: {
      displayName: 'SectorName';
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
   * Evaluate and enforce foreign-ownership capital thresholds for a sector.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maxForeignOwnershipPct?: ActionParam.PrimitiveType<'double'> | null;

    readonly minCapitalThreshold: ActionParam.PrimitiveType<'double'>;

    readonly restrictionLevel: ActionParam.PrimitiveType<'string'>;

    readonly sectorName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate and enforce foreign-ownership capital thresholds for a sector.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceInvestmentGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceInvestmentGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluate and enforce foreign-ownership capital thresholds for a sector.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [maxForeignOwnershipPct]
 * @param {ActionParam.PrimitiveType<"double">} minCapitalThreshold
 * @param {ActionParam.PrimitiveType<"string">} restrictionLevel
 * @param {ActionParam.PrimitiveType<"string">} sectorName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforceInvestmentGate extends ActionDefinition<enforceInvestmentGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceInvestmentGate';
    description: 'Evaluate and enforce foreign-ownership capital thresholds for a sector.';
    displayName: 'Enforce Investment Gate';
    modifiedEntities: {
      InvestmentSector: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceInvestmentGate.ParamsDefinition;
    rid: 'ri.action.enforce-investment-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-investment-gate';

    signatures: enforceInvestmentGate.Signatures;
  };
  apiName: 'enforceInvestmentGate';
  type: 'action';
  unsanitizedApiName: 'enforce-investment-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceInvestmentGate: enforceInvestmentGate = {
  apiName: 'enforceInvestmentGate',
  type: 'action',
  unsanitizedApiName: 'enforce-investment-gate',
  osdkMetadata: $osdkMetadata,
};
