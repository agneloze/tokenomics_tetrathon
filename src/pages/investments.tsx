import { TrendingUp, Shield, Info, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Chart, baseChartOption, chartColors } from "@/components/chart"
import { investments, portfolioAllocation, type PageId } from "@/lib/data"
import { cn } from "@/lib/utils"

type InvestmentsProps = {
  onNavigate: (page: PageId) => void
}

const riskColors: Record<string, string> = {
  low: "bg-primary/10 text-primary",
  medium: "bg-amber-500/10 text-amber-500",
  high: "bg-rose-500/10 text-rose-500",
}

const portfolioOption = {
  ...baseChartOption,
  legend: {
    orient: "vertical",
    right: "5%",
    top: "center",
    textStyle: { color: "#94A3B8", fontSize: 11 },
    icon: "circle",
    itemGap: 10,
  },
  series: [
    {
      type: "pie",
      radius: ["50%", "72%"],
      center: ["35%", "50%"],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 4,
        borderColor: "#1E293B",
        borderWidth: 2,
      },
      label: { show: false },
      emphasis: {
        scale: true,
        scaleSize: 4,
        label: {
          show: true,
          fontSize: 13,
          fontWeight: "bold",
          formatter: "{b}\n{d}%",
          color: "#F1F5F9",
        },
      },
      data: [
        { name: "SIP — Mutual Fund", value: 50, itemStyle: { color: chartColors.emerald } },
        { name: "Gold ETF", value: 30, itemStyle: { color: chartColors.teal } },
        { name: "Liquid Fund", value: 20, itemStyle: { color: chartColors.blue } },
      ],
    },
  ],
}

export function InvestmentsPage({ onNavigate }: InvestmentsProps) {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Personalized Investment Recommendations</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Curated by AI based on your risk profile, income stability, and financial goals.
        </p>
      </div>

      {/* Investment cards */}
      <div className="grid gap-3 md:grid-cols-3">
        {investments.map((inv) => (
          <Card
            key={inv.id}
            className={cn(
              "relative",
              inv.tag === "Recommended" && "border-primary/30"
            )}
          >
            {inv.tag && (
              <div className="absolute -top-2.5 left-4">
                <Badge className="bg-primary text-primary-foreground text-xs">{inv.tag}</Badge>
              </div>
            )}
            <CardHeader className="pt-4">
              <div className="flex items-center justify-between">
                <div className="flex size-8 items-center justify-center rounded-md bg-primary/10">
                  <TrendingUp className="size-4 text-primary" />
                </div>
                <Badge variant="secondary" className={cn("text-xs", riskColors[inv.riskLevel])}>
                  <Shield className="mr-1 size-3" />
                  {inv.risk}
                </Badge>
              </div>
              <CardTitle className="mt-2 text-base">{inv.title}</CardTitle>
              <CardDescription className="text-xs text-muted-foreground">{inv.subtitle}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-end justify-between rounded-md border border-border bg-muted/20 p-3">
                <div>
                  <p className="text-xs text-muted-foreground">Expected Return</p>
                  <p className="text-xl font-bold text-primary">{inv.expectedReturn}</p>
                </div>
                <TrendingUp className="size-6 text-primary/20" />
              </div>

              <div className="rounded-md bg-muted/20 p-3">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Info className="size-3" />
                  Why this fits you
                </div>
                <p className="mt-1 text-xs leading-relaxed text-foreground/80">{inv.reason}</p>
              </div>

              <Button
                variant={inv.tag === "Recommended" ? "default" : "outline"}
                className="w-full"
                size="sm"
                onClick={() => onNavigate("assistant")}
              >
                Learn More
                <ArrowRight className="size-3.5" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Portfolio allocation */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Recommended Portfolio Allocation</CardTitle>
          <CardDescription className="text-xs">A diversified split optimized for your medium-risk profile.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid items-center gap-4 lg:grid-cols-2">
            <Chart option={portfolioOption} className="h-64" />
            <div className="space-y-2">
              {portfolioAllocation.map((item, i) => {
                const colors = [chartColors.emerald, chartColors.teal, chartColors.blue]
                return (
                  <div key={item.name} className="flex items-center justify-between rounded-md border border-border bg-muted/20 p-3">
                    <div className="flex items-center gap-2.5">
                      <span className="size-2.5 rounded-full" style={{ backgroundColor: colors[i] }} />
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    <span className="text-base font-bold">{item.value}%</span>
                  </div>
                )
              })}
              <div className="rounded-md border border-border bg-muted/20 p-3">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground">AI Insight:</span> This allocation balances growth and stability. The 50% SIP weighting leverages your stable income, while the liquid fund ensures emergency readiness.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
