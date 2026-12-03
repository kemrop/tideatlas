import type { Coa, Peptide, Vendor } from "../types.js";

// Sample data only. All vendors below are fictional.
export const peptides: Peptide[] = [
  { id: "bpc-157", name: "BPC-157", category: "Recovery" },
  { id: "tb-500", name: "TB-500", category: "Recovery" },
  { id: "semaglutide", name: "Semaglutide", category: "Metabolic" },
  { id: "ghk-cu", name: "GHK-Cu", category: "Cosmetic" },
  { id: "cjc-1295", name: "CJC-1295" },
  { id: "dsip", name: "DSIP" },
  { id: "epitalon", name: "Epitalon" },
  { id: "igf-1-lr3", name: "IGF-1 LR3" },
  { id: "ipamorelin", name: "Ipamorelin" },
  { id: "kisspeptin", name: "Kisspeptin" },
  { id: "kpv", name: "KPV" },
  { id: "ll-37", name: "LL-37" },
  { id: "mots-c", name: "MOTS-c" },
  { id: "pt-141", name: "PT-141" },
  { id: "retatrutide", name: "Retatrutide" },
  { id: "selank", name: "Selank" },
  { id: "semax", name: "Semax" },
  { id: "sermorelin", name: "Sermorelin" },
  { id: "ss-31", name: "SS-31" },
  { id: "tesamorelin", name: "Tesamorelin" },
  { id: "thymosin-alpha-1", name: "Thymosin Alpha 1" },
  { id: "tirzepatide", name: "Tirzepatide" },
];

export const vendors: Vendor[] = [
  {
    id: "example-peptide-labs",
    name: "Example Peptide Labs",
    country: "US",
    coaAvailability: "per-batch",
    peptideIds: ["bpc-157", "tb-500", "kpv", "ghk-cu", "ipamorelin"],
  },
  {
    id: "northwind-biosciences",
    name: "Northwind Biosciences",
    country: "CA",
    coaAvailability: "per-batch",
    peptideIds: ["semaglutide", "tirzepatide", "retatrutide", "mots-c"],
  },
  {
    id: "acme-amino-supply",
    name: "Acme Amino Supply",
    country: "US",
    coaAvailability: "limited",
    peptideIds: ["bpc-157", "cjc-1295", "ipamorelin", "sermorelin"],
  },
  {
    id: "blue-harbor-research",
    name: "Blue Harbor Research",
    country: "GB",
    coaAvailability: "limited",
    peptideIds: ["selank", "semax", "dsip", "epitalon"],
  },
  {
    id: "contoso-compounds",
    name: "Contoso Compounds",
    country: "DE",
    coaAvailability: "per-batch",
    peptideIds: ["ll-37", "kpv", "thymosin-alpha-1", "ss-31"],
  },
  {
    id: "fabrikam-peptides",
    name: "Fabrikam Peptides",
    country: "US",
    coaAvailability: "none",
    peptideIds: ["tirzepatide", "semaglutide", "retatrutide"],
  },
  {
    id: "globex-research-chemicals",
    name: "Globex Research Chemicals",
    country: "AU",
    coaAvailability: "none",
    peptideIds: ["pt-141", "kisspeptin", "igf-1-lr3"],
  },
  {
    id: "initech-bio",
    name: "Initech Bio",
    country: "US",
    coaAvailability: "limited",
    peptideIds: ["tesamorelin", "sermorelin", "cjc-1295", "ipamorelin"],
  },
  {
    id: "umbrella-lane-labs",
    name: "Umbrella Lane Labs",
    country: "NL",
    coaAvailability: "per-batch",
    peptideIds: ["ghk-cu", "epitalon", "mots-c"],
  },
  {
    id: "wonka-works-peptides",
    name: "Wonka Works Peptides",
    country: "US",
    coaAvailability: "none",
    peptideIds: [],
  },
];

// Fictional COA records for the sample vendors above.
export const coas: Coa[] = [
  {
    id: "coa-0001",
    vendorId: "example-peptide-labs",
    peptideId: "bpc-157",
    batch: "EPL-BPC-2026-01",
    lab: "Sample Analytical Lab",
    testedAt: "2026-09-14",
    purityPercent: 99.1,
    url: "https://example.com/coas/coa-0001.pdf",
  },
  {
    id: "coa-0002",
    vendorId: "northwind-biosciences",
    peptideId: "semaglutide",
    batch: "NWB-SEM-2026-03",
    lab: "Sample Analytical Lab",
    testedAt: "2026-10-02",
    purityPercent: 98.6,
    url: "https://example.com/coas/coa-0002.pdf",
  },
];
