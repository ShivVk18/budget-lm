// src/lib/pricing/pricing-data.ts

export const pricingData = {
  chatgpt: {
    name: "ChatGPT",

    plans: {
      plus: {
        label: "Plus",
        monthlyPrice: 20,
        type: "individual",
        bestFor: ["solo developers", "freelancers"],
      },

      team: {
        label: "Team",
        monthlyPricePerSeat: 30,
        minimumSeats: 2,
        type: "team",
        bestFor: ["small teams", "collaboration"],
      },

      enterprise: {
        label: "Enterprise",
        customPricing: true,
        estimatedMonthlyPerSeat: 60,
        type: "enterprise",
      },

      api: {
        label: "API Direct",
        pricingModel: "token",
        inputPerMillionTokens: 5,
        outputPerMillionTokens: 15,
      },
    },

    officialPricingUrl: "https://openai.com/chatgpt/pricing",
  },

  claude: {
    name: "Claude",

    plans: {
      free: {
        label: "Free",
        monthlyPrice: 0,
      },

      pro: {
        label: "Pro",
        monthlyPrice: 20,
      },

      max: {
        label: "Max",
        monthlyPrice: 100,
      },

      team: {
        label: "Team",
        monthlyPricePerSeat: 30,
        minimumSeats: 5,
      },

      enterprise: {
        label: "Enterprise",
        customPricing: true,
        estimatedMonthlyPerSeat: 60,
      },

      api: {
        label: "API Direct",
        pricingModel: "token",
        inputPerMillionTokens: 3,
        outputPerMillionTokens: 15,
      },
    },

    officialPricingUrl: "https://www.anthropic.com/pricing",
  },

  cursor: {
    name: "Cursor",

    plans: {
      hobby: {
        label: "Hobby",
        monthlyPrice: 0,
      },

      pro: {
        label: "Pro",
        monthlyPrice: 20,
      },

      business: {
        label: "Business",
        monthlyPricePerSeat: 40,
      },

      enterprise: {
        label: "Enterprise",
        customPricing: true,
        estimatedMonthlyPerSeat: 70,
      },
    },

    officialPricingUrl: "https://cursor.com/pricing",
  },

  copilot: {
    name: "GitHub Copilot",

    plans: {
      individual: {
        label: "Individual",
        monthlyPrice: 10,
      },

      business: {
        label: "Business",
        monthlyPricePerSeat: 19,
      },

      enterprise: {
        label: "Enterprise",
        monthlyPricePerSeat: 39,
      },
    },

    officialPricingUrl:
      "https://github.com/features/copilot/plans",
  },

  gemini: {
    name: "Gemini",

    plans: {
      pro: {
        label: "Pro",
        monthlyPrice: 20,
      },

      ultra: {
        label: "Ultra",
        monthlyPrice: 125,
      },

      api: {
        label: "API",
        pricingModel: "token",
        inputPerMillionTokens: 3.5,
        outputPerMillionTokens: 10.5,
      },
    },

    officialPricingUrl:
      "https://deepmind.google/technologies/gemini",
  },

  windsurf: {
    name: "Windsurf",

    plans: {
      free: {
        label: "Free",
        monthlyPrice: 0,
      },

      pro: {
        label: "Pro",
        monthlyPrice: 15,
      },

      teams: {
        label: "Teams",
        monthlyPricePerSeat: 30,
      },
    },

    officialPricingUrl: "https://windsurf.com/pricing",
  },
};