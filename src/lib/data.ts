export type PageId =
  | "login"
  | "onboarding"
  | "dashboard"
  | "credit"
  | "investments"
  | "assistant"
  | "analytics"
  | "settings"

export const userProfile = {
  name: "Sample User",
  greeting: "Good Afternoon, Sample User",
  subtext: "Here's your latest financial overview.",
  avatarInitials: "SU",
}

export const dashboardMetrics = {
  creditScore: 742,
  creditScoreLabel: "Excellent",
  financialHealth: 84,
  investmentReadiness: "Medium Risk",
  monthlySavings: 18500,
}

export const aiSummary =
  "Your financial profile indicates strong payment discipline and a stable income pattern. Improving your monthly savings by approximately ₹3,000 could significantly strengthen your credit profile and increase your investment capacity over the coming year."

export const financialInsights = [
  {
    type: "positive",
    title: "Consistent Bill Payments",
    description:
      "Your consistent bill payments positively impacted your score.",
  },
  {
    type: "caution",
    title: "High Monthly Expenses",
    description:
      "Reducing monthly expenses could further improve your credit profile.",
  },
  {
    type: "positive",
    title: "Stable Savings",
    description:
      "Maintaining current savings can increase loan eligibility.",
  },
] as const

export const incomeExpenseData = [
  { month: "Jan", income: 68000, expenses: 42000 },
  { month: "Feb", income: 68000, expenses: 45000 },
  { month: "Mar", income: 72000, expenses: 38000 },
  { month: "Apr", income: 68000, expenses: 41000 },
  { month: "May", income: 75000, expenses: 44000 },
  { month: "Jun", income: 75000, expenses: 39500 },
  { month: "Jul", income: 78000, expenses: 42500 },
]

export const savingsTrendData = [
  { month: "Jan", savings: 12000 },
  { month: "Feb", savings: 13500 },
  { month: "Mar", savings: 15500 },
  { month: "Apr", savings: 16000 },
  { month: "May", savings: 17200 },
  { month: "Jun", savings: 18000 },
  { month: "Jul", savings: 18500 },
]

export const creditFactors = [
  { name: "Stable Income", value: 28, type: "positive" },
  { name: "Regular Bill Payments", value: 24, type: "positive" },
  { name: "Consistent Savings", value: 18, type: "positive" },
  { name: "Low Debt", value: 14, type: "positive" },
  { name: "High Monthly Expenses", value: 9, type: "negative" },
  { name: "Recent Large Transactions", value: 4, type: "negative" },
  { name: "Late Utility Payment", value: 3, type: "negative" },
]

export const positiveFactors = [
  { title: "Stable Income", description: "Consistent monthly income of ₹78,000 over 12 months." },
  { title: "Regular Bill Payments", description: "96% on-time payment rate across all accounts." },
  { title: "Consistent Savings", description: "Average monthly savings of ₹18,500 maintained." },
  { title: "Low Debt", description: "Debt-to-income ratio of 18%, well below the 35% threshold." },
]

export const negativeFactors = [
  { title: "High Monthly Expenses", description: "Expenses at 54% of income, above the recommended 40%." },
  { title: "Recent Large Transactions", description: "Two transactions above ₹50,000 in the last 90 days." },
  { title: "Late Utility Payment", description: "One utility payment delayed by 7 days in the last cycle." },
]

export const aiExplanation = [
  "Your credit score is primarily influenced by your consistent income and timely bill payments. These two factors alone account for over 50% of your overall score, reflecting a strong foundation of financial reliability.",
  "Reducing discretionary expenses could improve your overall financial profile over time. Bringing your monthly expense ratio below 40% would add an estimated 15-25 points to your score within the next two reporting cycles.",
]

export const investments = [
  {
    id: "sip",
    title: "SIP — Mutual Fund",
    subtitle: "₹500/month",
    risk: "Low Risk",
    riskLevel: "low",
    expectedReturn: "11%",
    tag: "Recommended",
    reason:
      "Matches your stable income and conservative risk profile. A systematic investment plan builds wealth gradually through rupee-cost averaging.",
    allocation: 50,
  },
  {
    id: "gold-etf",
    title: "Gold ETF",
    subtitle: "Diversification",
    risk: "Medium Risk",
    riskLevel: "medium",
    expectedReturn: "9%",
    tag: null,
    reason:
      "Provides portfolio diversification and acts as a hedge against inflation. Gold ETFs offer liquidity and transparent pricing.",
    allocation: 30,
  },
  {
    id: "liquid-fund",
    title: "Liquid Fund",
    subtitle: "Emergency Savings",
    risk: "Low Risk",
    riskLevel: "low",
    expectedReturn: "6%",
    tag: null,
    reason:
      "Ideal for parking emergency funds with higher returns than a savings account. Withdrawals processed within one business day.",
    allocation: 20,
  },
]

export const portfolioAllocation = [
  { name: "SIP — Mutual Fund", value: 50 },
  { name: "Gold ETF", value: 30 },
  { name: "Liquid Fund", value: 20 },
]

export const chatMessages = [
  {
    role: "user",
    content: "How can I improve my credit score?",
  },
  {
    role: "assistant",
    content:
      "Based on your financial profile, maintaining timely bill payments, increasing monthly savings, and reducing unnecessary expenses will gradually improve your creditworthiness. Specifically, bringing your expense-to-income ratio below 40% could add 15-25 points within two reporting cycles.",
  },
  {
    role: "user",
    content: "Can I start investing with ₹500?",
  },
  {
    role: "assistant",
    content:
      "Yes. Based on your current profile, a SIP of ₹500 per month would be a suitable starting point with relatively low risk. Over 10 years at an expected 11% annual return, this could grow to approximately ₹1,08,000 through the power of compounding.",
  },
] as const

export const analyticsMetrics = {
  netSavings: 18500,
  debtRatio: 18,
  emergencyFund: 55500,
  monthlyBudget: 42500,
}

export const financialHealthTimeline = [
  { month: "Jan", health: 62 },
  { month: "Feb", health: 65 },
  { month: "Mar", health: 68 },
  { month: "Apr", health: 72 },
  { month: "May", health: 76 },
  { month: "Jun", health: 80 },
  { month: "Jul", health: 84 },
]

export const creditScoreHistory = [
  { month: "Jan", score: 680 },
  { month: "Feb", score: 695 },
  { month: "Mar", score: 708 },
  { month: "Apr", score: 715 },
  { month: "May", score: 728 },
  { month: "Jun", score: 736 },
  { month: "Jul", score: 742 },
]

export const spendingCategories = [
  { name: "Housing", value: 18000 },
  { name: "Food & Groceries", value: 9500 },
  { name: "Transport", value: 5200 },
  { name: "Utilities", value: 4800 },
  { name: "Entertainment", value: 3500 },
  { name: "Healthcare", value: 1500 },
]

export const investmentGrowthProjection = [
  { year: "Year 1", conservative: 6600, moderate: 7800, aggressive: 9200 },
  { year: "Year 2", conservative: 13900, moderate: 16800, aggressive: 20100 },
  { year: "Year 3", conservative: 21800, moderate: 27200, aggressive: 33400 },
  { year: "Year 4", conservative: 30400, moderate: 39100, aggressive: 49500 },
  { year: "Year 5", conservative: 39700, moderate: 52800, aggressive: 68900 },
]

export const onboardingOptions = {
  billPayment: ["Always", "Usually", "Sometimes", "Rarely"],
  savingsHabit: ["Excellent", "Good", "Average", "Poor"],
  investmentExperience: ["None", "Beginner", "Intermediate", "Advanced"],
  riskAppetite: ["Low", "Moderate", "High"],
} as const
