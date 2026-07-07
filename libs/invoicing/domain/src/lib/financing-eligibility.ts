import { ApprovedInvoice } from "./invoice";

export function canRequestFinancing(
  invoice: ApprovedInvoice,
  hasSupplierFinancingPermission: boolean,
): boolean {
  return hasSupplierFinancingPermission;
}
