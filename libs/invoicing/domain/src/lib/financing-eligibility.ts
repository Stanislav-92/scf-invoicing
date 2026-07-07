import { ApprovedInvoice } from "./invoice";

export const SUPPLIER_FINANCING_PERMISSION = 'supplier:financing' as const;

export function canRequestFinancing(
  invoice: ApprovedInvoice,
  hasSupplierFinancingPermission: boolean,
): boolean {
  return hasSupplierFinancingPermission;
}
