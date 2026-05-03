export const revenueData = [
  { month: "Jan", revenue: 12400, target: 11000 },
  { month: "Feb", revenue: 18200, target: 14000 },
  { month: "Mar", revenue: 15800, target: 16000 },
  { month: "Apr", revenue: 22100, target: 18000 },
  { month: "May", revenue: 19600, target: 20000 },
  { month: "Jun", revenue: 27800, target: 22000 },
  { month: "Jul", revenue: 31200, target: 25000 },
  { month: "Aug", revenue: 28900, target: 28000 },
  { month: "Sep", revenue: 35400, target: 30000 },
  { month: "Oct", revenue: 38100, target: 33000 },
  { month: "Nov", revenue: 42600, target: 36000 },
  { month: "Dec", revenue: 48200, target: 40000 },
];

export const userGrowthData = [
  { week: "W1", users: 420, active: 310 },
  { week: "W2", users: 580, active: 420 },
  { week: "W3", users: 720, active: 530 },
  { week: "W4", users: 940, active: 680 },
  { week: "W5", users: 1100, active: 820 },
  { week: "W6", users: 1380, active: 1020 },
  { week: "W7", users: 1620, active: 1240 },
  { week: "W8", users: 1890, active: 1480 },
];

export const statsData = [
  {
    id: 1,
    label: "Total Users",
    value: 48291,
    change: "+12.5%",
    positive: true,
    icon: "Users",
    color: "purple",
  },
  {
    id: 2,
    label: "Monthly Revenue",
    value: "$48,200",
    change: "+18.2%",
    positive: true,
    icon: "DollarSign",
    color: "cyan",
  },
  {
    id: 3,
    label: "Active Sessions",
    value: 3842,
    change: "+7.4%",
    positive: true,
    icon: "Activity",
    color: "purple",
  },
  {
    id: 4,
    label: "Churn Rate",
    value: "2.4%",
    change: "-0.8%",
    positive: true,
    icon: "TrendingDown",
    color: "cyan",
  },
];

export const usersData = [
  { id: 1, name: "Arjun Sharma", email: "arjun@example.com", plan: "Pro", status: "Active", joined: "Jan 12, 2024", avatar: "AS", spend: "$240" },
  { id: 2, name: "Priya Mehta", email: "priya@example.com", plan: "Enterprise", status: "Active", joined: "Feb 3, 2024", avatar: "PM", spend: "$890" },
  { id: 3, name: "Lucas Oliveira", email: "lucas@example.com", plan: "Starter", status: "Inactive", joined: "Mar 18, 2024", avatar: "LO", spend: "$49" },
  { id: 4, name: "Zara Ahmed", email: "zara@example.com", plan: "Pro", status: "Active", joined: "Apr 7, 2024", avatar: "ZA", spend: "$240" },
  { id: 5, name: "Noah Williams", email: "noah@example.com", plan: "Enterprise", status: "Active", joined: "Apr 22, 2024", avatar: "NW", spend: "$890" },
  { id: 6, name: "Mei Chen", email: "mei@example.com", plan: "Pro", status: "Active", joined: "May 9, 2024", avatar: "MC", spend: "$240" },
  { id: 7, name: "Ethan Brooks", email: "ethan@example.com", plan: "Starter", status: "Inactive", joined: "May 30, 2024", avatar: "EB", spend: "$49" },
  { id: 8, name: "Sofia Rossi", email: "sofia@example.com", plan: "Pro", status: "Active", joined: "Jun 14, 2024", avatar: "SR", spend: "$240" },
  { id: 9, name: "Ravi Patel", email: "ravi@example.com", plan: "Enterprise", status: "Active", joined: "Jul 1, 2024", avatar: "RP", spend: "$890" },
  { id: 10, name: "Aisha Nkosi", email: "aisha@example.com", plan: "Starter", status: "Active", joined: "Jul 19, 2024", avatar: "AN", spend: "$49" },
  { id: 11, name: "James Kim", email: "james@example.com", plan: "Pro", status: "Inactive", joined: "Aug 5, 2024", avatar: "JK", spend: "$240" },
  { id: 12, name: "Fatima Al-Hassan", email: "fatima@example.com", plan: "Enterprise", status: "Active", joined: "Aug 23, 2024", avatar: "FA", spend: "$890" },
];

export const activityData = [
  { id: 1, user: "Priya Mehta", action: "Upgraded to Enterprise plan", time: "2 min ago", type: "upgrade" },
  { id: 2, user: "Noah Williams", action: "Generated 50 AI reports", time: "8 min ago", type: "ai" },
  { id: 3, user: "Lucas Oliveira", action: "Account deactivated", time: "24 min ago", type: "warning" },
  { id: 4, user: "Zara Ahmed", action: "Connected Slack integration", time: "1 hr ago", type: "integration" },
  { id: 5, user: "Mei Chen", action: "New Pro subscription started", time: "2 hrs ago", type: "upgrade" },
  { id: 6, user: "Ravi Patel", action: "API usage limit reached", time: "3 hrs ago", type: "warning" },
  { id: 7, user: "Aisha Nkosi", action: "Completed onboarding flow", time: "5 hrs ago", type: "success" },
  { id: 8, user: "James Kim", action: "Exported analytics report", time: "6 hrs ago", type: "export" },
];

export const aiSuggestions = [
  "What are my top performing users this month?",
  "Show me revenue trends for Q4",
  "Which plan has the highest churn rate?",
  "How can I improve user retention?",
  "Summarize this week's activity",
];
