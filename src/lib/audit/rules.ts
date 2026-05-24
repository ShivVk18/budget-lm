export const auditRules = [
  {
    id: "chatgpt-team-small",

    condition: (tool: any) =>
      tool.name === "chatgpt" &&
      tool.plan === "team" &&
      tool.seats <= 2,

    recommendation: {
      recommendedPlan: "plus",

      reason:
        "ChatGPT Team is unnecessary for teams with 2 or fewer users.",

      calculateSavings: (tool: any) => {
        return tool.monthlySpend - 40;
      },
    },
  },

  {
    id: "cursor-business-small",

    condition: (tool: any) =>
      tool.name === "cursor" &&
      tool.plan === "business" &&
      tool.seats <= 3,

    recommendation: {
      recommendedPlan: "pro",

      reason:
        "Cursor Business may be overkill for smaller engineering teams.",

      calculateSavings: (tool: any) => {
        return tool.monthlySpend - 60;
      },
    },
  },
];