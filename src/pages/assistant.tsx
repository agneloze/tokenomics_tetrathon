import { useState, useRef, useEffect } from "react"
import { Send, Bot, Sparkles, User } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { chatMessages } from "@/lib/data"
import { cn } from "@/lib/utils"

type Message = {
  role: "user" | "assistant"
  content: string
}

const suggestions = [
  "How can I improve my credit score?",
  "What's the best investment for ₹500/month?",
  "How much should I save for emergencies?",
  "Should I pay off my loan early?",
]

const aiResponses: Record<string, string> = {
  "How can I improve my credit score?":
    "Based on your financial profile, maintaining timely bill payments, increasing monthly savings, and reducing unnecessary expenses will gradually improve your creditworthiness. Specifically, bringing your expense-to-income ratio below 40% could add 15-25 points within two reporting cycles.",
  "What's the best investment for ₹500/month?":
    "A SIP of ₹500 per month would be a suitable starting point with relatively low risk. Over 10 years at an expected 11% annual return, this could grow to approximately ₹1,08,000 through the power of compounding.",
  "How much should I save for emergencies?":
    "Aim for 3-6 months of expenses as your emergency fund. Based on your monthly expenses of ₹42,500, a target of ₹1,27,500 to ₹2,55,000 is recommended. Your current liquid fund allocation is a good start.",
  "Should I pay off my loan early?":
    "It depends on the interest rate. If your loan interest exceeds your investment returns (e.g. 11% SIP), prioritise repayment. If it's lower, maintaining investments while paying EMIs may be more beneficial financially.",
}

export function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([...chatMessages])
  const [input, setInput] = useState("")
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages, typing])

  const handleSend = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return

    setMessages((m) => [...m, { role: "user", content: trimmed }])
    setInput("")
    setTyping(true)

    setTimeout(() => {
      const response = aiResponses[trimmed] ||
        "I can help you understand your credit score, investment options, and financial health. Try asking about your credit assessment, recommended investments, or savings strategies."
      setMessages((m) => [...m, { role: "assistant", content: response }])
      setTyping(false)
    }, 1000)
  }

  return (
    <div className="flex h-[calc(100vh-5.5rem)] flex-col gap-3">
      <div>
        <h1 className="text-xl font-bold tracking-tight">AI Assistant</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">Ask anything about your finances.</p>
      </div>

      <Card className="flex flex-1 flex-col overflow-hidden">
        {/* Messages */}
        <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={cn("flex gap-2.5", msg.role === "user" && "flex-row-reverse")}
            >
              <div
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-md",
                  msg.role === "assistant" ? "bg-primary/10" : "bg-muted"
                )}
              >
                {msg.role === "assistant" ? (
                  <Bot className="size-3.5 text-primary" />
                ) : (
                  <User className="size-3.5 text-muted-foreground" />
                )}
              </div>
              <div
                className={cn(
                  "max-w-[75%] rounded-lg px-3 py-2 text-sm leading-relaxed",
                  msg.role === "assistant"
                    ? "bg-muted/40 text-foreground"
                    : "bg-primary/10 text-foreground"
                )}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {typing && (
            <div className="flex gap-2.5">
              <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10">
                <Bot className="size-3.5 text-primary" />
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-muted/40 px-3 py-3">
                <span className="size-1.5 rounded-full bg-muted-foreground animate-typing" style={{ animationDelay: "0s" }} />
                <span className="size-1.5 rounded-full bg-muted-foreground animate-typing" style={{ animationDelay: "0.2s" }} />
                <span className="size-1.5 rounded-full bg-muted-foreground animate-typing" style={{ animationDelay: "0.4s" }} />
              </div>
            </div>
          )}
        </div>

        {/* Suggestions */}
        {messages.length <= 2 && (
          <div className="flex flex-wrap gap-1.5 border-t border-border px-4 py-2.5">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => handleSend(s)}
                className="flex items-center gap-1 rounded-md border border-border bg-muted/30 px-2.5 py-1 text-xs text-muted-foreground transition-colors duration-150 hover:border-primary/30 hover:text-foreground"
              >
                <Sparkles className="size-3 text-primary" />
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="border-t border-border p-3">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSend(input)
            }}
            className="flex gap-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about your finances..."
              className="h-10 flex-1"
            />
            <Button type="submit" size="icon" aria-label="Send message" disabled={!input.trim() || typing}>
              <Send className="size-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  )
}
