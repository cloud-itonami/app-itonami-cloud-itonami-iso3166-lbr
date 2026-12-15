export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-lbr" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.liberiamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Lbr" as const;
export const ONTOLOGY_DISPLAY_NAME = "Liberia Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Liberia's public-sector market-entry compliance covering PPCC procurement, LBR business registration, and Investment Act foreign-ownership gates." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/liberia-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementRegulation": "entityId",
  "BusinessRegistration": "entityId",
  "InvestmentSector": "entityId",
  "MarketEntryPhase": "entityId",
  "ComplianceGovernor": "entityId",
  "ProcurementOperation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-business-entity": {
    "objectType": "BusinessRegistration",
    "primaryKey": "entityId"
  },
  "activate-procurement-regulation": {
    "objectType": "ProcurementRegulation",
    "primaryKey": "entityId"
  },
  "complete-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "enforce-investment-gate": {
    "objectType": "InvestmentSector",
    "primaryKey": "entityId"
  },
  "initiate-procurement-operation": {
    "objectType": "ProcurementOperation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
