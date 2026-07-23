import { Check, X, Sparkles, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Chart, baseChartOption, chartColors } from "@/components/chart"
import { useCountUp } from "@/hooks/use-count-up"
import {
  dashboardMetrics,
  creditFactors,
  positiveFactors,
  negativeFactors,
  aiExplanation,
  type PageId,
} from "@/lib/data"

type CreditProps = {
  onNavigate: (page: PageId) => void
}

const contributionOption = {
  ...baseChartOption,
  grid: { ...baseChartOption.grid, top: "5%" },
  xAxis: {
    type: "value",
    max: 30,
    splitLine: { lineStyle: { color: "rgba(255,255,255,0.05)" } },
    axisLabel: { color: "#94A3B8", fontSize: 11, formatter: (v: number) => `${v}%` },
  },
  yAxis: {
    type: "category",
    data: creditFactors.map((f) => f.name).reverse(),
    axisLine: { lineStyle: { color: "rgba(255,255,255,0.08)" } },
    axisTick: { show: false },
    axisLabel: { color: "#94A3B8", fontSize: 11 },
  },
  series: [
    {
      type: "bar",
      data: creditFactors
        .map((f) => ({
          value: f.value,
          itemStyle: {
            color: f.type === "positive" ? chartColors.emerald : chartColors.rose,
            borderRadius: [0, 3, 3, 0],
          },
        }))
        .reverse(),
      barWidth: "55%",
      label: {
        show: true,
        position: "right",
        formatter: "{c}%",
        color: "#94A3B8",
        fontSize: 11,
      },
    },
  ],
}

export function CreditPage({ onNavigate }: CreditProps) {
  const animatedScore = useCountUp(dashboardMetrics.creditScore)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Understand Your Credit Score</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          A transparent breakdown of every factor that shapes your creditworthiness.
        </p>
      </div>

      {/* Score banner */}
      <Card>
        <CardContent className="flex flex-col items-center justify-between gap-4 p-4 sm:flex-row">
          <div className="flex items-center gap-4">
            <div className="flex size-14 items-center justify-center rounded-lg bg-primary/10">
              <span className="text-xl font-bold text-primary">{animatedScore}</span>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Your Credit Score</p>
              <div className="mt-1 flex items-center gap-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">{dashboardMetrics.creditScoreLabel}</Badge>
                <span className="text-xs text-muted-foreground">Range: 300 - 900</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="rounded-md border border-border px-3 py-1.5 text-center">
              <p className="text-xs text-muted-foreground">Last Updated</p>
              <p className="text-sm font-medium">Jul 2026</p>
            </div>
            <div className="rounded-md border border-border px-3 py-1.5 text-center">
              <p className="text-xs text-muted-foreground">Change</p>
              <p className="text-sm font-medium text-primary">+6 pts</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contribution chart + AI explanation */}
      <div className="grid gap-3 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Factor Contributions</CardTitle>
          </CardHeader>
          <CardContent>
            <Chart option={contributionOption} className="h-72" />
          </CardContent>
        </Card>

        <Card className="border-primary/20">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-primary" />
              <CardTitle className="text-sm font-semibold">AI Explanation</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {aiExplanation.map((para, i) => (
              <p key={i} className="text-xs leading-relaxed text-muted-foreground">
                {para}
              </p>
            ))}
            <div className="rounded-md border border-border bg-muted/30 p-2.5">
              <p className="text-xs text-muted-foreground">
                <span className="font-medium text-foreground">Key takeaway:</span> Your score is strong. Focus on reducing discretionary expenses to push above 760.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Positive & Negative factors */}
      <div className="grid gap-3 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-1.5">
              <Check className="size-4 text-primary" />
              <CardTitle className="text-sm">Positive Factors</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {positiveFactors.map((factor) => (
              <div key={factor.title} className="flex gap-2.5 rounded-md border border-border bg-muted/20 p-3">
                <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-medium">{factor.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{factor.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-1.5">
              <X className="size-4 text-rose-500" />
              <CardTitle className="text-sm">Negative Factors</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {negativeFactors.map((factor) => (
              <div key={factor.title} className="flex gap-2.5 rounded-md border border-border bg-muted/20 p-3">
                <X className="mt-0.5 size-3.5 shrink-0 text-rose-500" />
                <div>
                  <p className="text-sm font-medium">{factor.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{factor.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* CTA */}
      <Card className="border-primary/20">
        <CardContent className="flex flex-col items-center justify-between gap-3 p-4 sm:flex-row">
          <div>
            <h3 className="text-sm font-semibold">Want to improve your score?</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Ask our AI for a personalized improvement plan based on your profile.
            </p>
          </div>
          <Button size="sm" onClick={() => onNavigate("assistant")}>
            How can I improve my score?
            <ArrowRight className="size-3.5" />
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
