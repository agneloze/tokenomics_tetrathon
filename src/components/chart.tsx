import { useEffect, useRef } from "react"
import * as echarts from "echarts"

type ChartProps = {
  option: echarts.EChartsCoreOption
  className?: string
  style?: React.CSSProperties
}

export function Chart({ option, className, style }: ChartProps) {
  const chartRef = useRef<HTMLDivElement>(null)
  const chartInstance = useRef<echarts.ECharts | null>(null)

  useEffect(() => {
    if (!chartRef.current) return

    chartInstance.current = echarts.init(chartRef.current, "dark")
    chartInstance.current.setOption(option)

    const handleResize = () => chartInstance.current?.resize()
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      chartInstance.current?.dispose()
      chartInstance.current = null
    }
  }, [option])

  return (
    <div
      ref={chartRef}
      className={className}
      style={{ width: "100%", height: "100%", minHeight: 200, ...style }}
    />
  )
}

export const chartColors = {
  emerald: "#10B981",
  teal: "#14B8A6",
  green: "#22C55E",
  blue: "#3B82F6",
  amber: "#F59E0B",
  rose: "#F43F5E",
  slate: "#64748B",
  slateLight: "#94A3B8",
}

export const baseChartOption = {
  backgroundColor: "transparent",
  textStyle: {
    color: "#CBD5E1",
    fontFamily: "Inter, sans-serif",
  },
  tooltip: {
    backgroundColor: "#1E293B",
    borderColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    textStyle: { color: "#F1F5F9", fontFamily: "Inter, sans-serif" },
  },
  grid: {
    left: "3%",
    right: "4%",
    bottom: "3%",
    top: "10%",
    containLabel: true,
  },
}
