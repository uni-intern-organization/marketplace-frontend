export function billingFeatureLabel(t: (key: string) => string, featureId: string): string {
  return t(`billing.feature.${featureId}`)
}

export function billingPlanName(t: (key: string) => string, planId: string, fallback?: string): string {
  const translated = t(`billing.planNames.${planId}`)
  if (translated !== `billing.planNames.${planId}`) return translated
  return fallback ?? planId
}

export function billingPlanDescription(t: (key: string) => string, planId: string, fallback?: string): string {
  const translated = t(`billing.planDescriptions.${planId}`)
  if (translated !== `billing.planDescriptions.${planId}`) return translated
  return fallback ?? ''
}
