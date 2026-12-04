import { Button } from "@/components/ui/button"

// amul-ui picks each card's emoji from keywords in the question (hooks/store/chat
// KEYWORD_ICON_MAP, en/hi/gu entries). The first match wins, so money and scheme rows are
// matched before the broad cow/milk words those questions also contain.
const ICON_KEYWORDS: Array<{ icon: string; keywords: string[] }> = [
  {
    icon: "🏛️",
    keywords: ["યોજન", "સહાય", "योजना", "सहाय", "scheme", "subsidy", "yojana"],
  },
  {
    icon: "💰",
    keywords: [
      "કમાણી", "આવક", "બોનસ", "ભાવ", "એપીએમસી", "कमाई", "आय", "बोनस", "भाव", "apmc",
      "earning", "income", "bonus", "price", "rate", "પાક", "crop", "cultivation", "soil",
    ],
  },
  {
    icon: "🐮",
    keywords: [
      "ગાય", "ભેંસ", "પશુ", "દૂધ", "ઉત્પાદન", "गाय", "भैंस", "पशु", "दूध", "cow", "buffalo",
      "animal", "milk", "mastitis", "calving", "bred", "pregnant", "yield", "calf", "calves",
      "production",
    ],
  },
  {
    icon: "🪴",
    keywords: ["હવામાન", "मौसम", "weather", "rain", "forecast"],
  },
]

// The main chat falls back to a random icon; every widget question is about animal care,
// so the cow is the fallback here.
function questionIcon(question: string): string {
  const text = question.toLowerCase()
  return ICON_KEYWORDS.find(({ keywords }) => keywords.some((k) => text.includes(k)))?.icon ?? "🐮"
}

// Material Symbols "perm_phone_msg" (Apache 2.0), as amul-ui's ContactIcon draws it.
function ContactIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 -960 960 960" fill="#F65151" className={className} aria-hidden="true">
      <path d="M480-440v-360q0-17 11.5-28.5T520-840h280q17 0 28.5 11.5T840-800v200q0 17-11.5 28.5T800-560H600L480-440Zm318 320q-125 0-247-54.5T329-329Q229-429 174.5-551T120-798q0-18 12-30t30-12h162q14 0 25 9.5t13 22.5l26 140q2 16-1 27t-11 19l-97 98q20 37 47.5 71.5T387-386q31 31 65 57.5t72 48.5l94-94q9-9 23.5-13.5T670-390l138 28q14 4 23 14.5t9 23.5v162q0 18-12 30t-30 12Z" />
    </svg>
  )
}

type WelcomePanelProps = {
  welcome: string
  questions: string[]
  disabled?: boolean
  onAsk: (question: string) => void
}

// amul-ui's WelcomePanel at phone width: the greeting, its last line (the call / WhatsApp
// line) with the phone icon on the number, then one full-width card per question.
export function WelcomePanel({ welcome, questions, disabled, onAsk }: WelcomePanelProps) {
  const lines = welcome
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
  const introLines = lines.slice(0, -1)
  const contactLine = lines.at(-1)
  // Matches Latin and Gujarati digits, with hyphens.
  const numberMatch = contactLine?.match(/[0-9૦-૯][0-9૦-૯-]{7,}/)

  return (
    <div className="flex w-full flex-col items-center px-2 py-1.5">
      <div className="mb-1.5 text-center text-xs leading-snug font-medium text-foreground">
        {introLines.map((line) => (
          <div key={line}>{line}</div>
        ))}
        {contactLine &&
          (numberMatch?.index !== undefined ? (
            <div>
              {contactLine.slice(0, numberMatch.index)}
              <span className="inline-flex items-center gap-1.5 align-middle whitespace-nowrap">
                <ContactIcon className="size-4 shrink-0" />
                <span>{numberMatch[0]}</span>
              </span>
              {contactLine.slice(numberMatch.index + numberMatch[0].length)}
            </div>
          ) : (
            <div>{contactLine}</div>
          ))}
      </div>

      {/* Pixel values on purpose, as in amul-ui: the root font size is 90%, so rem steps would
          fall short of the 12px gap and 44px tap target. */}
      <div className="flex w-full max-w-2xl flex-col gap-[12px]">
        {questions.map((question) => (
          <Button
            key={question}
            variant="ghost"
            disabled={disabled}
            onClick={() => onAsk(question)}
            className="h-auto min-h-[44px] w-full justify-start gap-2.5 rounded-xl border border-gray-100 bg-white px-3 py-2.5 text-left whitespace-normal shadow-sm transition-all duration-200 hover:bg-gray-50 hover:shadow-md"
          >
            <span className="shrink-0 text-base leading-none" aria-hidden="true">
              {questionIcon(question)}
            </span>
            <span className="flex-1 text-sm leading-tight font-medium text-gray-900">
              {question}
            </span>
          </Button>
        ))}
      </div>
    </div>
  )
}
