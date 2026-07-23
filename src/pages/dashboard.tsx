import { TrendingUp, TrendingDown, Sparkles, ArrowUpRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Chart, baseChartOption, chartColors } from "@/components/chart"
import { useCountUp } from "@/hooks/use-count-up"
import {
  userProfile,
  dashboardMetrics,
  aiSummary,
  financialInsights,
  incomeExpenseData,
  savingsTrendData,
  type PageId,
} from "@/lib/data"
import { cn } from "@/lib/utils"

type DashboardProps = {
  onNavigate: (page: PageId) => void
}

function CreditScoreBar({ score }: { score: number }) {
  const animatedScore = useCountUp(score)
  const pct = ((animatedScore - 300) / (900 - 300)) * 100
  return (
    <div className="space-y-2">
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold">{animatedScore}</span>
        <span className="text-sm text-muted-foreground">/ 900</span>
      </div>
      <Progress value={pct} className="h-2" />
      <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">{dashboardMetrics.creditScoreLabel}</Badge>
    </div>
  )
}

function HealthBar({ percent }: { percent: number }) {
  const animatedPercent = useCountUp(percent)
  return (
    <div className="space-y-2">
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold">{animatedPercent}%</span>
      </div>
      <Progress value={animatedPercent} className="h-2" />
      <p className="text-xs text-muted-foreground">Healthy profile</p>
    </div>
  )
}

const incomeExpenseOption = {
  ...baseChartOption,
  legend: {
    data: ["Income", "Expenses"],
    textStyle: { color: "#94A3B8", fontSize: 11 },
    icon: "circle",
    top: 0,
    right: 0,
  },
  xAxis: {
    type: "category",
    data: incomeExpenseData.map((d) => d.month),
    axisLine: { lineStyle: { color: "rgba(255,255,255,0.08)" } },
    axisTick: { show: false },
    axisLabel: { color: "#94A3B8", fontSize: 11 },
  },
  yAxis: {
    type: "value",
    splitLine: { lineStyle: { color: "rgba(255,255,255,0.05)" } },
    axisLabel: {
      color: "#94A3B8",
      fontSize: 11,
      formatter: (v: number) => `₹${v / 1000}k`,
    },
  },
  series: [
    {
      name: "Income",
      type: "bar",
      data: incomeExpenseData.map((d) => d.income),
      itemStyle: { color: chartColors.emerald, borderRadius: [3, 3, 0, 0] },
      barWidth: "30%",
    },
    {
      name: "Expenses",
      type: "bar",
      data: incomeExpenseData.map((d) => d.expenses),
      itemStyle: { color: chartColors.slate, borderRadius: [3, 3, 0, 0] },
      barWidth: "30%",
    },
  ],
}

const savingsTrendOption = {
  ...baseChartOption,
  xAxis: {
    type: "category",
    data: savingsTrendData.map((d) => d.month),
    boundaryGap: false,
    axisLine: { lineStyle: { color: "rgba(255,255,255,0.08)" } },
    axisTick: { show: false },
    axisLabel: { color: "#94A3B8", fontSize: 11 },
  },
  yAxis: {
    type: "value",
    splitLine: { lineStyle: { color: "rgba(255,255,255,0.05)" } },
    axisLabel: {
      color: "#94A3B8",
      fontSize: 11,
      formatter: (v: number) => `₹${v / 1000}k`,
    },
  },
  series: [
    {
      type: "line",
      data: savingsTrendData.map((d) => d.savings),
      smooth: true,
      symbol: "circle",
      symbolSize: 5,
      lineStyle: { width: 2, color: chartColors.teal },
      itemStyle: { color: chartColors.teal },
      areaStyle: {
        color: {
          type: "linear",
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: "rgba(20,184,166,0.15)" },
            { offset: 1, color: "rgba(20,184,166,0)" },
          ],
        },
      },
    },
  ],
}

export function DashboardPage({ onNavigate }: DashboardProps) {
  const animatedSavings = useCountUp(dashboardMetrics.monthlySavings)

  return (
    <div className="space-y-4">
      {/* Greeting */}
      <div>
        <h1 className="text-xl font-bold tracking-tight">{userProfile.greeting}</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">{userProfile.subtext}</p>
      </div>

      {/* AI Summary card */}
      <Card className="border-primary/20">
        <CardContent className="flex items-start gap-3 p-4">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10">
            <Sparkles className="size-4 text-primary" />
          </div>
          <div className="flex-1">
            <div className="mb-1 flex items-center gap-2">
              <h3 className="text-sm font-semibold">AI Financial Summary</h3>
              <Badge variant="secondary" className="bg-muted text-muted-foreground text-[10px]">AI Generated</Badge>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{aiSummary}</p>
          </div>
        </CardContent>
      </Card>

      {/* Top metric cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-1">
            <CardTitle className="text-xs font-medium text-muted-foreground">Credit Score</CardTitle>
          </CardHeader>
          <CardContent>
            <CreditScoreBar score={dashboardMetrics.creditScore} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1">
            <CardTitle className="text-xs font-medium text-muted-foreground">Financial Health</CardTitle>
          </CardHeader>
          <CardContent>
            <HealthBar percent={dashboardMetrics.financialHealth} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1">
            <CardTitle className="text-xs font-medium text-muted-foreground">Investment Readiness</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-lg font-semibold">{dashboardMetrics.investmentReadiness}</p>
            <Badge variant="secondary" className="bg-amber-500/10 text-amber-500 text-xs">Balanced</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1">
            <CardTitle className="text-xs font-medium text-muted-foreground">Monthly Savings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1.5">
            <p className="text-2xl font-bold">₹{animatedSavings.toLocaleString("en-IN")}</p>
            <div className="flex items-center gap-1 text-xs text-primary">
              <ArrowUpRight className="size-3" />
              +₹2,500 vs last month
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts row */}
      <div className="grid gap-3 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Income vs Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <Chart option={incomeExpenseOption} className="h-64" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Savings Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <Chart option={savingsTrendOption} className="h-64" />
          </CardContent>
        </Card>
      </div>

      {/* Financial Insights */}
      <div>
        <h2 className="mb-3 text-sm font-semibold">Financial Insights</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {financialInsights.map((insight) => (
            <Card key={insight.title} className={cn(insight.type === "positive" ? "border-l-2 border-l-primary" : "border-l-2 border-l-amber-500")}>
              <CardContent className="space-y-1.5 p-4">
                <div className="flex items-center gap-1.5">
                  {insight.type === "positive" ? (
                    <TrendingUp className="size-3.5 text-primary" />
                  ) : (
                    <TrendingDown className="size-3.5 text-amber-500" />
                  )}
                  <h3 className="text-sm font-medium">{insight.title}</h3>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">{insight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={() => onNavigate("credit")}>
          View Credit Assessment
        </Button>
        <Button variant="outline" size="sm" onClick={() => onNavigate("investments")}>
          Explore Investments
        </Button>
        <Button variant="outline" size="sm" onClick={() => onNavigate("assistant")}>
          Ask AI Assistant
        </Button>
      </div>
    </div>
  )
}
