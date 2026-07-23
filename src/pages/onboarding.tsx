import { useState } from "react"
import { ArrowRight, ArrowLeft, Check, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { onboardingOptions, type PageId } from "@/lib/data"

type OnboardingProps = {
  onNavigate: (page: PageId) => void
}

type FormState = {
  fullName: string
  age: string
  occupation: string
  monthlyIncome: string
  monthlyExpenses: string
  currentSavings: string
  existingLoans: string
  billPayment: string
  savingsHabit: string
  investmentExperience: string
  riskAppetite: string
}

const initialState: FormState = {
  fullName: "",
  age: "",
  occupation: "",
  monthlyIncome: "",
  monthlyExpenses: "",
  currentSavings: "",
  existingLoans: "",
  billPayment: "",
  savingsHabit: "",
  investmentExperience: "",
  riskAppetite: "",
}

const step1Fields: { key: keyof FormState; label: string; placeholder: string; prefix?: string }[] = [
  { key: "fullName", label: "Full Name", placeholder: "e.g. Rahul Sharma" },
  { key: "age", label: "Age", placeholder: "e.g. 28" },
  { key: "occupation", label: "Occupation", placeholder: "e.g. Software Engineer" },
  { key: "monthlyIncome", label: "Monthly Income", placeholder: "e.g. 78000", prefix: "₹" },
  { key: "monthlyExpenses", label: "Monthly Expenses", placeholder: "e.g. 42500", prefix: "₹" },
  { key: "currentSavings", label: "Current Savings", placeholder: "e.g. 55500", prefix: "₹" },
  { key: "existingLoans", label: "Existing Loans", placeholder: "e.g. 150000", prefix: "₹" },
]

const step2Fields: { key: keyof FormState; label: string; options: readonly string[] }[] = [
  { key: "billPayment", label: "Bill Payment Consistency", options: onboardingOptions.billPayment },
  { key: "savingsHabit", label: "Savings Habit", options: onboardingOptions.savingsHabit },
  { key: "investmentExperience", label: "Investment Experience", options: onboardingOptions.investmentExperience },
  { key: "riskAppetite", label: "Risk Appetite", options: onboardingOptions.riskAppetite },
]

function OptionPill({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-md border px-3 py-1.5 text-sm font-medium transition-colors duration-150",
        selected
          ? "border-primary bg-primary/10 text-primary"
          : "border-border bg-muted/30 text-muted-foreground hover:border-primary/30 hover:text-foreground"
      )}
    >
      {label}
    </button>
  )
}

export function OnboardingPage({ onNavigate }: OnboardingProps) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState<FormState>(initialState)
  const [loading, setLoading] = useState(false)

  const update = (key: keyof FormState, value: string) => setForm((f) => ({ ...f, [key]: value }))

  const handleContinue = () => setStep(2)

  const handleGenerate = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      onNavigate("dashboard")
    }, 1200)
  }

  const progress = step === 1 ? 50 : 100

  return (
    <div className="flex min-h-svh items-center justify-center bg-background px-4 py-6">
      <div className="w-full max-w-xl">
        {/* Step indicator */}
        <div className="mb-5 text-center">
          <div className="mb-2 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Step {step} of 2</span>
            <span>·</span>
            <span>{step === 1 ? "Personal & Financial Details" : "Financial Behaviour"}</span>
          </div>
          <div className="mx-auto h-1 w-full max-w-md overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <Card className="border-border">
          <CardHeader className="text-center">
            <CardTitle className="text-xl">
              {step === 1 ? "Tell us about yourself" : "Your financial behaviour"}
            </CardTitle>
            <CardDescription>
              {step === 1
                ? "We use this to build your personalized financial profile."
                : "These details help our AI understand your financial habits."}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {step === 1 ? (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  {step1Fields.map((field) => (
                    <div key={field.key} className={cn("space-y-1.5", field.key === "fullName" || field.key === "occupation" ? "sm:col-span-2" : "")}>
                      <Label htmlFor={field.key} className="text-sm">{field.label}</Label>
                      <div className="relative">
                        {field.prefix && (
                          <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                            {field.prefix}
                          </span>
                        )}
                        <Input
                          id={field.key}
                          type={field.key === "age" || field.prefix ? "number" : "text"}
                          placeholder={field.placeholder}
                          value={form[field.key]}
                          onChange={(e) => update(field.key, e.target.value)}
                          className={cn(field.prefix && "pl-6")}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <Button size="lg" className="w-full" onClick={handleContinue}>
                  Continue
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            ) : (
              <div className="space-y-5">
                {step2Fields.map((field) => (
                  <div key={field.key} className="space-y-2">
                    <Label className="text-sm font-medium">{field.label}</Label>
                    <div className="flex flex-wrap gap-2">
                      {field.options.map((option) => (
                        <OptionPill
                          key={option}
                          label={option}
                          selected={form[field.key] === option}
                          onClick={() => update(field.key, option)}
                        />
                      ))}
                    </div>
                  </div>
                ))}

                <div className="flex gap-2 pt-1">
                  <Button variant="outline" size="lg" onClick={() => setStep(1)} disabled={loading}>
                    <ArrowLeft className="size-4" />
                    Back
                  </Button>
                  <Button size="lg" className="flex-1" onClick={handleGenerate} disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        Generate My Financial Profile
                        <Check className="size-4" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
