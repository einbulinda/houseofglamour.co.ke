import type { Channel } from "@hog/config";

export type CampaignType =
  | "PERCENTAGE_DISCOUNT"
  | "FIXED_DISCOUNT"
  | "BUY_X_GET_Y"
  | "BUNDLE"
  | "FREE_SHIPPING"
  | "FLASH_SALE";

export type CampaignStatus =
  | "DRAFT"
  | "SCHEDULED"
  | "ACTIVE"
  | "PAUSED"
  | "ENDED"
  | "CANCELLED";

export type DiscountType = "PERCENTAGE" | "FIXED";

export type CampaignRuleType =
  | "PRODUCT"
  | "CATEGORY"
  | "BRAND"
  | "ORDER_MINIMUM"
  | "CUSTOMER_SEGMENT";

export interface Campaign {
  id: string;
  name: string;
  slug: string;
  description?: string;
  campaignType: CampaignType;
  status: CampaignStatus;
  startDate: Date;
  endDate: Date;
  channels: Channel | "ALL";
  priority: number;
  bannerImageUrl?: string;
  termsText?: string;
  budgetLimit?: number;
  totalRedeemed: number;
  createdBy: string;
  createdAt: Date;
}

export interface CampaignRule {
  id: string;
  campaignId: string;
  ruleType: CampaignRuleType;
  targetId?: string;
  discountValue: number;
  discountType: DiscountType;
  maxUsesTotal?: number;
  maxUsesPerCustomer?: number;
  minQuantity?: number;
  currentUses: number;
}

export interface PromoCode {
  id: string;
  campaignId: string;
  code: string;
  isSingleUse: boolean;
  maxUses?: number;
  currentUses: number;
  isActive: boolean;
}

export interface CampaignRedemption {
  id: string;
  campaignId: string;
  promoCodeId?: string;
  orderId: string;
  customerId?: string;
  discountAmount: number;
  redeemedAt: Date;
}
