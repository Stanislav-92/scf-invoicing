import { computed } from '@angular/core';
import { signalStore, withComputed, withState } from '@ngrx/signals';
import { User } from "./user"
import { supplierUser } from './mock-users';
import { hasPermission } from './has-permission';

type AuthState = {
  user: User;
}

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState<AuthState>({ user: supplierUser }),
  withComputed(({ user }) => ({
    hasSupplierFinancing: computed(() => 
      hasPermission(user(), 'supplier:financing')
    ),
  }))
);
