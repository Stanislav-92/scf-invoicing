import { User } from "./user";

export const supplierUser: User = {
  id: 'user-1',
  name: 'Supplier User',
  permissions: ['supplier:financing'],
};

export const buyerUser: User = {
  id: 'user-2',
  name: 'Buyer User',
  permissions: [],
};
