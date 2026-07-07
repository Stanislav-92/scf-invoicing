import { User } from "./user";

export function hasPermission(user: User, permission: string): boolean {
  return user.permissions.includes(permission);
}
