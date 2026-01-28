export interface PricingPlanFeature {
  textKey: string;
  hasTooltip?: boolean;
}

export interface PricingPlan {
  id: string;
  nameKey: string;
  descriptionKey: string;
  price: number;
  priceMonthly?: number;
  featuresHeaderKey?: string;
  features: PricingPlanFeature[];
  buttonKey: string;
  buttonVariant?: "primary" | "secondary" | "outline";
  isPopular?: boolean;
}

export interface PricingDialogHook {
  open: boolean;
  setOpen: (open: boolean) => void;
  plans: PricingPlan[];
  handlePlanAction: (planId: string) => void;
  isUpgrading: boolean;
  selectedPlanId?: string | null;
  currentPlanId?: string | null;
  isTrialing?: boolean;
}
