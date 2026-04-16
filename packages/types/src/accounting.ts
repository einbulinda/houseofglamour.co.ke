// ---------------------------------------------------------------------------
// Chart of Accounts
// ---------------------------------------------------------------------------

export type AccountType =
  | "ASSET"
  | "LIABILITY"
  | "EQUITY"
  | "REVENUE"
  | "EXPENSE";

export type NormalBalance = "DEBIT" | "CREDIT";

export interface Account {
  id: string;
  accountNumber: number;
  name: string;
  accountType: AccountType;
  accountGroupId: string;
  parentAccountId?: string;
  description?: string;
  isActive: boolean;
  isSystem: boolean;
  isBankAccount: boolean;
  currency: string;
  createdAt: Date;
}

// ---------------------------------------------------------------------------
// Fiscal periods
// ---------------------------------------------------------------------------

export type FiscalYearStatus = "OPEN" | "CLOSED" | "LOCKED";
export type FiscalPeriodStatus = "OPEN" | "CLOSED" | "ADJUSTMENT";

export interface FiscalYear {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  status: FiscalYearStatus;
  closedBy?: string;
  closedAt?: Date;
}

export interface FiscalPeriod {
  id: string;
  fiscalYearId: string;
  name: string;
  periodNumber: number;
  startDate: Date;
  endDate: Date;
  status: FiscalPeriodStatus;
}

// ---------------------------------------------------------------------------
// Journal entries
// ---------------------------------------------------------------------------

export type JournalSourceType =
  | "SALE"
  | "PURCHASE"
  | "PAYMENT"
  | "RECEIPT"
  | "MANUAL"
  | "ADJUSTMENT"
  | "CLOSING";

export type JournalStatus = "DRAFT" | "POSTED" | "REVERSED";

export interface JournalEntry {
  id: string;
  entryNumber: string;
  fiscalPeriodId: string;
  entryDate: Date;
  description: string;
  sourceType: JournalSourceType;
  sourceId?: string;
  status: JournalStatus;
  isReversing: boolean;
  reversedEntryId?: string;
  postedBy?: string;
  postedAt?: Date;
  approvedBy?: string;
  approvedAt?: Date;
  createdBy: string;
  createdAt: Date;
  lines: JournalLine[];
}

export interface JournalLine {
  id: string;
  journalEntryId: string;
  accountId: string;
  debitAmount: number;
  creditAmount: number;
  description?: string;
  costCentreId?: string;
  taxCodeId?: string;
  currency: string;
  exchangeRate: number;
}

// ---------------------------------------------------------------------------
// Tax
// ---------------------------------------------------------------------------

export interface TaxCode {
  id: string;
  code: string;
  name: string;
  rate: number;
  accountIdOutput: string;
  accountIdInput: string;
  isActive: boolean;
}
