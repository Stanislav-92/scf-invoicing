import {
  ApprovedInvoice,
  FinancingErrorCode,
  FinancingRequestedInvoice,
  Invoice,
  InvoiceStatus,
  RequestFinancingResult,
} from '@scf-invoicing/domain';

function error(code: FinancingErrorCode, message: string): RequestFinancingResult {
  return { __typename: 'FinancingError', code, message };
}

export function mockRequestFinancing(
  invoices: Invoice[],
  invoiceId: string,
  hasPermission: boolean,
): RequestFinancingResult {
  const invoice = invoices.find((invoice) => invoice?.id === invoiceId);

  if (!invoice) {
    return error(FinancingErrorCode.UNKNOWN, 'Invoice not found');
  }

  if (invoice.status !== InvoiceStatus.APPROVED) {
    return error(FinancingErrorCode.INVOICE_NOT_APPROVED, 'Invoice is not approved');
  }

  if (!hasPermission) {
    return error(FinancingErrorCode.FORBIDDEN, 'Missing supplier:financing permission');
  }

  const approved = invoice as ApprovedInvoice;
  const expiresAt = new Date(approved.financingOffer.expiresAt);

  if (expiresAt < new Date()) {
    return error(FinancingErrorCode.OFFER_EXPIRED, 'Financing offer has expired');
  }

  const updated: FinancingRequestedInvoice = {
    ...approved,
    status: InvoiceStatus.FINANCING_REQUESTED,
  };

  return {
    __typename: 'FinancingRequested',
    invoice: updated,
  }
}