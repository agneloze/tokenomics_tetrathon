import React from "react"
import { TrendingUp, Wallet, Scale, Shield, PiggyBank } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Chart, baseChartOption, chartColors } from "@/components/chart"
import { useCountUp } from "@/hooks/use-count-up"
import {
  financialHealthTimeline,
  creditScoreHistory,
  spendingCategories,
  investmentGrowthProjection,
} from "@/lib/data"

const healthTimelineOption = {
  ...baseChartOption,
  xAxis: {
    type: "category",
    data: financialHealthTimeline.map((d) => d.month),
    boundaryGap: false,
    axisLine: { lineStyle: { color: "rgba(255,255,255,0.08)" } },
    axisTick: { show: false },
    axisLabel: { color: "#94A3B8", fontSize: 11 },
  },
  yAxis: {
    type: "value",
    min: 50,
    max: 100,
    splitLine: { lineStyle: { color: "rgba(255,255,255,0.05)" } },
    axisLabel: { color: "#94A3B8", fontSize: 11, formatter: (v: number) => `${v}%` },
  },
  series: [
    {
      type: "line",
      data: financialHealthTimeline.map((d) => d.health),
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

const creditHistoryOption = {
  ...baseChartOption,
  xAxis: {
    type: "category",
    data: creditScoreHistory.map((d) => d.month),
    boundaryGap: false,
    axisLine: { lineStyle: { color: "rgba(255,255,255,0.08)" } },
    axisTick: { show: false },
    axisLabel: { color: "#94A3B8", fontSize: 11 },
  },
  yAxis: {
    type: "value",
    min: 650,
    max: 800,
    splitLine: { lineStyle: { color: "rgba(255,255,255,0.05)" } },
    axisLabel: { color: "#94A3B8", fontSize: 11 },
  },
  series: [
    {
      type: "line",
      data: creditScoreHistory.map((d) => d.score),
      smooth: true,
      symbol: "circle",
      symbolSize: 6,
      lineStyle: { width: 2, color: chartColors.emerald },
      itemStyle: { color: chartColors.emerald },
      label: {
        show: true,
        position: "top",
        color: "#94A3B8",
        fontSize: 10,
        formatter: "{c}",
      },
    },
  ],
}

const spendingOption = {
  ...baseChartOption,
  grid: { ...baseChartOption.grid, left: "15%" },
  xAxis: {
    type: "value",
    splitLine: { lineStyle: { color: "rgba(255,255,255,0.05)" } },
    axisLabel: { color: "#94A3B8", fontSize: 11, formatter: (v: number) => `₹${v / 1000}k` },
  },
  yAxis: {
    type: "category",
    data: spendingCategories.map((c) => c.name).reverse(),
    axisLine: { lineStyle: { color: "rgba(255,255,255,0.08)" } },
    axisTick: { show: false },
    axisLabel: { color: "#94A3B8", fontSize: 11 },
  },
  series: [
    {
      type: "bar",
      data: spendingCategories
        .map((c, i) => ({
          value: c.value,
          itemStyle: {
            color: [chartColors.emerald, chartColors.teal, chartColors.blue, chartColors.amber, chartColors.green, chartColors.slate][i],
            borderRadius: [0, 3, 3, 0],
          },
        }))
        .reverse(),
      barWidth: "55%",
      label: {
        show: true,
        position: "right",
        formatter: (p: { value: number }) => `₹${(p.value / 1000).toFixed(1)}k`,
        color: "#94A3B8",
        fontSize: 10,
      },
    },
  ],
}

const growthOption = {
  ...baseChartOption,
  legend: {
    data: ["Conservative", "Moderate", "Aggressive"],
    textStyle: { color: "#94A3B8", fontSize: 11 },
    icon: "circle",
    top: 0,
  },
  xAxis: {
    type: "category",
    data: investmentGrowthProjection.map((d) => d.year),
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
      formatter: (v: number) => `₹${(v / 1000).toFixed(0)}k`,
    },
  },
  series: [
    {
      name: "Conservative",
      type: "line",
      data: investmentGrowthProjection.map((d) => d.conservative),
      smooth: true,
      symbol: "circle",
      symbolSize: 4,
      lineStyle: { width: 2, color: chartColors.slate },
      itemStyle: { color: chartColors.slate },
    },
    {
      name: "Moderate",
      type: "line",
      data: investmentGrowthProjection.map((d) => d.moderate),
      smooth: true,
      symbol: "circle",
      symbolSize: 4,
      lineStyle: { width: 2, color: chartColors.emerald },
      itemStyle: { color: chartColors.emerald },
    },
    {
      name: "Aggressive",
      type: "line",
      data: investmentGrowthProjection.map((d) => d.aggressive),
      smooth: true,
      symbol: "circle",
      symbolSize: 4,
      lineStyle: { width: 2, color: chartColors.amber },
      itemStyle: { color: chartColors.amber },
    },
  ],
}

type MetricCardDef = {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: number
  prefix: string
  suffix: string
  color: string
}

function AnalyticsMetricCard({ icon: Icon, label, value, prefix, suffix, color }: MetricCardDef) {
  const animatedValue = useCountUp(value)
  return (
    <Card>
      <CardContent className="flex items-center gap-3 p-4">
        <div className="flex size-9 items-center justify-center rounded-md bg-muted">
          <Icon className={`size-4 ${color}`} />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-lg font-bold">
            {prefix}{animatedValue.toLocaleString("en-IN")}{suffix}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

const metricCards: MetricCardDef[] = [
  { icon: Wallet, label: "Net Savings", value: 18500, prefix: "₹", suffix: "", color: "text-primary" },
  { icon: Scale, label: "Debt Ratio", value: 18, prefix: "", suffix: "%", color: "text-amber-500" },
  { icon: Shield, label: "Emergency Fund", value: 55500, prefix: "₹", suffix: "", color: "text-foreground" },
  { icon: PiggyBank, label: "Monthly Budget", value: 42500, prefix: "₹", suffix: "", color: "text-foreground" },
]

export function AnalyticsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Analytics</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">Deep insights into your financial trends and projections.</p>
      </div>

      {/* Metric cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {metricCards.map((metric) => (
          <AnalyticsMetricCard key={metric.label} {...metric} />
        ))}
      </div>

      {/* Charts grid */}
      <div className="grid gap-3 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Financial Health Timeline</CardTitle>
            <CardDescription className="text-xs">Your health score progression over the past 7 months.</CardDescription>
          </CardHeader>
          <CardContent>
            <Chart option={healthTimelineOption} className="h-64" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Credit Score History</CardTitle>
            <CardDescription className="text-xs">Monthly credit score tracking with trend data.</CardDescription>
          </CardHeader>
          <CardContent>
            <Chart option={creditHistoryOption} className="h-64" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Monthly Spending Categories</CardTitle>
            <CardDescription className="text-xs">Where your money goes each month.</CardDescription>
          </CardHeader>
          <CardContent>
            <Chart option={spendingOption} className="h-64" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Investment Growth Projection</CardTitle>
            <CardDescription className="text-xs">5-year projected growth across risk strategies.</CardDescription>
          </CardHeader>
          <CardContent>
            <Chart option={growthOption} className="h-64" />
          </CardContent>
        </Card>
      </div>

      {/* Summary insight */}
      <Card className="border-primary/20">
        <CardContent className="flex items-start gap-3 p-4">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10">
            <TrendingUp className="size-4 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">AI Analytics Summary</h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Your financial health has improved by 22% over the past 7 months, driven by consistent savings growth and disciplined bill payments. At your current trajectory, you're projected to reach a credit score of 760+ within 4 months. Consider increasing your SIP contribution to accelerate long-term wealth accumulation.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
