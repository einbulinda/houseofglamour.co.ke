// ---------------------------------------------------------------------------
// Tax
// ---------------------------------------------------------------------------

/** Standard VAT rate in Kenya per the VAT Act (Cap 476) */
export const VAT_RATE = 0.16;

/** VAT-inclusive multiplier — multiply ex-VAT price to get inclusive price */
export const VAT_MULTIPLIER = 1 + VAT_RATE;

// ---------------------------------------------------------------------------
// Chart of Accounts — code ranges (see BRD §4.9.1)
// ---------------------------------------------------------------------------

export const ACCOUNT_RANGES = {
  ASSETS: { min: 1000, max: 1999 },
  LIABILITIES: { min: 2000, max: 2999 },
  EQUITY: { min: 3000, max: 3999 },
  REVENUE: { min: 4000, max: 4999 },
  COST_OF_GOODS_SOLD: { min: 5000, max: 5999 },
  OPERATING_EXPENSES: { min: 6000, max: 6999 },
  OTHER_ITEMS: { min: 7000, max: 7999 },
} as const;

/** Well-known system account numbers seeded at setup */
export const ACCOUNT_CODES = {
  // Assets
  CASH_AT_BANK: 1000,
  MPESA_FLOAT: 1010,
  PETTY_CASH: 1020,
  ACCOUNTS_RECEIVABLE: 1100,
  INVENTORY: 1200,
  PREPAID_EXPENSES: 1300,
  PROPERTY_EQUIPMENT: 1500,
  ACCUMULATED_DEPRECIATION: 1510,

  // Liabilities
  ACCOUNTS_PAYABLE: 2000,
  VAT_PAYABLE: 2100,
  VAT_RECEIVABLE: 2110,
  ACCRUED_EXPENSES: 2200,
  SALARIES_PAYABLE: 2300,
  CUSTOMER_DEPOSITS: 2400,
  LOAN_PAYABLE: 2500,

  // Equity
  OWNERS_CAPITAL: 3000,
  RETAINED_EARNINGS: 3100,
  CURRENT_YEAR_EARNINGS: 3200,
  DRAWINGS: 3300,

  // Revenue
  SALES_ONLINE: 4000,
  SALES_POS: 4010,
  SALES_RETURNS: 4100,
  SALES_DISCOUNTS: 4200,
  OTHER_INCOME: 4500,

  // COGS
  COGS: 5000,
  PURCHASE_DISCOUNTS: 5100,
  FREIGHT_IN: 5200,
  INVENTORY_WRITEOFFS: 5300,

  // Operating Expenses
  SALARIES_WAGES: 6000,
  RENT: 6100,
  UTILITIES: 6200,
  MARKETING: 6300,
  DELIVERY_COSTS: 6400,
  DEPRECIATION: 6500,
  PAYMENT_GATEWAY_FEES: 6600,
  OFFICE_SUPPLIES: 6700,
  INSURANCE: 6800,
  MISCELLANEOUS: 6900,

  // Other
  INTEREST_INCOME: 7000,
  INTEREST_EXPENSE: 7100,
  FX_GAIN_LOSS: 7200,
  TAX_EXPENSE: 7500,
} as const;

// ---------------------------------------------------------------------------
// Roles (see BRD §4.11.1)
// ---------------------------------------------------------------------------

export const ROLE_CODES = {
  ADMIN: "ADMIN",
  FINANCE_MANAGER: "FINANCE_MANAGER",
  STORE_MANAGER: "STORE_MANAGER",
  ACCOUNTANT: "ACCOUNTANT",
  CASHIER: "CASHIER",
  INVENTORY_CLERK: "INVENTORY_CLERK",
  VIEWER: "VIEWER",
} as const;

export type RoleCode = (typeof ROLE_CODES)[keyof typeof ROLE_CODES];

// ---------------------------------------------------------------------------
// Permissions (see BRD §4.11.1)
// ---------------------------------------------------------------------------

export const PERMISSIONS = {
  // Accounting
  ACCOUNTING_JOURNAL_CREATE: "accounting.journal.create",
  ACCOUNTING_JOURNAL_APPROVE: "accounting.journal.approve",
  ACCOUNTING_JOURNAL_VIEW: "accounting.journal.view",
  ACCOUNTING_REPORTS_VIEW: "reports.financial.view",
  ACCOUNTING_YEAR_CLOSE: "accounting.year.close",
  ACCOUNTING_BANK_RECONCILE: "accounting.bank.reconcile",

  // Inventory
  INVENTORY_VIEW: "inventory.view",
  INVENTORY_ADJUST: "inventory.adjust",
  INVENTORY_RESTOCK: "inventory.restock",

  // Orders
  ORDERS_VIEW: "orders.view",
  ORDERS_MANAGE: "orders.manage",
  ORDERS_REFUND: "orders.refund",

  // Products
  PRODUCTS_VIEW: "products.view",
  PRODUCTS_MANAGE: "products.manage",

  // Customers
  CUSTOMERS_VIEW: "customers.view",
  CUSTOMERS_MANAGE: "customers.manage",

  // Campaigns
  CAMPAIGNS_VIEW: "campaigns.view",
  CAMPAIGNS_MANAGE: "campaigns.manage",
  CAMPAIGNS_PUBLISH: "campaigns.publish",

  // Users & Roles
  USERS_MANAGE: "users.manage",
  ROLES_MANAGE: "roles.manage",

  // Reports
  REPORTS_OPERATIONAL: "reports.operational.view",
  REPORTS_FINANCIAL: "reports.financial.view",
} as const;

export type PermissionCode =
  (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

// ---------------------------------------------------------------------------
// Payment methods
// ---------------------------------------------------------------------------

export const PAYMENT_METHODS = {
  MPESA: "MPESA",
  AIRTEL: "AIRTEL",
  CARD: "CARD",
  CASH: "CASH",
} as const;

export type PaymentMethod =
  (typeof PAYMENT_METHODS)[keyof typeof PAYMENT_METHODS];

// ---------------------------------------------------------------------------
// Order / sales channels
// ---------------------------------------------------------------------------

export const CHANNELS = {
  ONLINE: "ONLINE",
  POS: "POS",
} as const;

export type Channel = (typeof CHANNELS)[keyof typeof CHANNELS];

// ---------------------------------------------------------------------------
// Pagination defaults
// ---------------------------------------------------------------------------

export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;
