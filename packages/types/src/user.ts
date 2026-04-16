import type { RoleCode } from "@hog/config";

// ---------------------------------------------------------------------------
// Staff users
// ---------------------------------------------------------------------------

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  roleId: string;
  storeId?: string;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
}

export interface Role {
  id: string;
  name: string;
  code: RoleCode;
  description?: string;
  isSystem: boolean;
  createdAt: Date;
}

export interface Permission {
  id: string;
  code: string;
  name: string;
  module: string;
  description?: string;
}

export interface RolePermission {
  id: string;
  roleId: string;
  permissionId: string;
  accessLevel: "FULL" | "READ_ONLY" | "NONE";
}

// ---------------------------------------------------------------------------
// Customers (public-facing accounts)
// ---------------------------------------------------------------------------

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone: string;
  isGuest: boolean;
  loyaltyPoints: number;
  createdAt: Date;
}

export interface CustomerAddress {
  id: string;
  customerId: string;
  label: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  county: string;
  postalCode?: string;
  isDefault: boolean;
}
