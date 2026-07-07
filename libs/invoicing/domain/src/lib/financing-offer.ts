import { DateTime, Money } from "./scalars";

export type FinancingOffer = {
  discountRate: number;
  netAmount: Money;
  expiresAt: DateTime;
}
