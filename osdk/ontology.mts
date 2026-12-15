import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-lbr under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProcurementRegulation = defineObject({
  apiName: "ProcurementRegulation",
  displayName: "PPCC Procurement Regulation",
  pluralDisplayName: "PPCC Procurement Regulations",
  description: "A generation of the Public Procurement and Concessions Act or its amendments as published by the PPCC.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actTitle: str(),
    generationYear: int(),
    approvedDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusinessRegistration = defineObject({
  apiName: "BusinessRegistration",
  displayName: "LBR Business Registration",
  pluralDisplayName: "LBR Business Registrations",
  description: "A company or business entity registered with the Liberia Business Registry under the Associations Law.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationNumber: str(),
    entityName: str(),
    tinNumber: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvestmentSector = defineObject({
  apiName: "InvestmentSector",
  displayName: "Investment Act Sector",
  pluralDisplayName: "Investment Act Sectors",
  description: "A sector listed in the Investment Act of 2010 Schedule with foreign-ownership restrictions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectorName: str(),
    restrictionLevel: str(),
    minCapitalThreshold: dbl(),
    maxForeignOwnershipPct: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A defined phase in the market-entry compliance workflow for a business entity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isCompleted: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Market-Entry Compliance Governor",
  pluralDisplayName: "Market-Entry Compliance Governors",
  description: "The governing actor that orchestrates market-entry compliance decisions for a business entity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    iso3166Code: str(),
    lastEvaluatedAt: ts(),
    isEnforcing: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementOperation = defineObject({
  apiName: "ProcurementOperation",
  displayName: "Procurement Operation",
  pluralDisplayName: "Procurement Operations",
  description: "A specific procurement or concessions operation governed by PPCC regulations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationName: str(),
    contractValue: dbl(),
    status: str(),
    initiatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRegulatesProcurement = defineLink({
  apiName: "regulatesProcurement",
  one: {
    object: objProcurementRegulation,
    metadata: {
      apiName: "regulatedOperations",
      displayName: "regulatedOperations",
      pluralDisplayName: "regulatedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementOperation,
    metadata: {
      apiName: "regulatingRegulation",
      displayName: "regulatingRegulation",
      pluralDisplayName: "regulatingRegulation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernsMarketEntry = defineLink({
  apiName: "governsMarketEntry",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRestrictsSector = defineLink({
  apiName: "restrictsSector",
  one: {
    object: objInvestmentSector,
    metadata: {
      apiName: "restrictedRegistrations",
      displayName: "restrictedRegistrations",
      pluralDisplayName: "restrictedRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessRegistration,
    metadata: {
      apiName: "restrictingSector",
      displayName: "restrictingSector",
      pluralDisplayName: "restrictingSector",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhasesForRegistration = defineLink({
  apiName: "phasesForRegistration",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "phasedRegistrations",
      displayName: "phasedRegistrations",
      pluralDisplayName: "phasedRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessRegistration,
    metadata: {
      apiName: "phasedRegistration",
      displayName: "phasedRegistration",
      pluralDisplayName: "phasedRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatesUnderRegulation = defineLink({
  apiName: "operatesUnderRegulation",
  one: {
    object: objProcurementOperation,
    metadata: {
      apiName: "operatingRegulations",
      displayName: "operatingRegulations",
      pluralDisplayName: "operatingRegulations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegulation,
    metadata: {
      apiName: "operatedOperation",
      displayName: "operatedOperation",
      pluralDisplayName: "operatedOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterBusinessEntity = defineCreateObjectAction({
  objectType: objBusinessRegistration,
  apiName: "register-business-entity",
  displayName: "Register Business Entity",
  description: "Create a new business registration record with LBR and LRA TIN details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationNumber: reqStr(),
    entityName: reqStr(),
    tinNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateProcurementRegulation = defineCreateObjectAction({
  objectType: objProcurementRegulation,
  apiName: "activate-procurement-regulation",
  displayName: "Activate Procurement Regulation",
  description: "Mark a regulation generation as the currently in-force version.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actTitle: reqStr(),
    generationYear: reqInt(),
    approvedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "complete-market-entry-phase",
  displayName: "Complete Market-Entry Phase",
  description: "Mark a compliance phase as completed and record the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceInvestmentGate = defineCreateObjectAction({
  objectType: objInvestmentSector,
  apiName: "enforce-investment-gate",
  displayName: "Enforce Investment Gate",
  description: "Evaluate and enforce foreign-ownership capital thresholds for a sector.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sectorName: reqStr(),
    restrictionLevel: reqStr(),
    minCapitalThreshold: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateProcurementOperation = defineCreateObjectAction({
  objectType: objProcurementOperation,
  apiName: "initiate-procurement-operation",
  displayName: "Initiate Procurement Operation",
  description: "Create and initiate a new procurement or concessions operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationName: reqStr(),
    contractValue: reqDbl(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
