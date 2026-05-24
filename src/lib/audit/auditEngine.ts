import { auditRules } from "./rules";

export function generateAudit(tools: any[]) {
  const recommendations = [];

  let totalSavings = 0;

  for (const tool of tools) {
    for (const rule of auditRules) {
      if (rule.condition(tool)) {
        const savings =
          rule.recommendation.calculateSavings(tool);

        totalSavings += savings;

        recommendations.push({
          tool: tool.name,

          currentPlan: tool.plan,

          recommendedPlan:
            rule.recommendation.recommendedPlan,

          savings,

          reason: rule.recommendation.reason,
        });
      }
    }
  }

  return {
    recommendations,
    totalSavings,
    annualSavings: totalSavings * 12,
  };
}