import { useState } from "react"
import { ChevronLeft, X } from "lucide-react"

import type { WidgetLocale } from "@openagrinet/amul-widget-contracts"
import amulText from "@/assets/amulText.svg"
import langIcon from "@/assets/langIcon.svg"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { languageLabels } from "@/copy"
import { cn } from "@/lib/utils"

type WidgetHeaderProps = {
  locale: WidgetLocale
  locales: readonly WidgetLocale[]
  onLocaleChange: (locale: WidgetLocale) => void
  languageLabel: string
  closeLabel: string
  onClose: () => void
  // Only passed while a conversation is on screen: returns to the question list without
  // clearing the chat (amul-ui AMUL-78).
  onBack?: () => void
  backLabel: string
  backDisabled?: boolean
}

// Mirrors amul-ui's ChatHeader at phone width, which is the width the widget iframe has. The
// main chat's FAQ button is replaced by close: the widget has no FAQ drawer, and it must be
// closable when it floats over a host page.
export function WidgetHeader({
  locale,
  locales,
  onLocaleChange,
  languageLabel,
  closeLabel,
  onClose,
  onBack,
  backLabel,
  backDisabled = false,
}: WidgetHeaderProps) {
  const [languageOpen, setLanguageOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full shrink-0 border-b border-[#E3E3E3] bg-white">
      <div className="flex h-16 items-center justify-between px-4">
        <div className="flex min-w-0 items-center gap-2">
          {onBack && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={backLabel}
              disabled={backDisabled}
              onClick={onBack}
              className="size-[44px] shrink-0 rounded-full border border-[#F65151]/50 bg-[#FFE2E2]/60 text-[#F65151] hover:bg-[#FFE2E2] hover:text-[#D93B3B]"
            >
              <ChevronLeft className="size-6" strokeWidth={2.25} />
            </Button>
          )}
          <div className="animate-smart-pulsate relative shrink-0">
            <img src="/AmulLogo.svg" alt="" className="size-9 rounded-full object-contain" />
          </div>
          <img src={amulText} alt="Amul AI" className="h-6 w-auto shrink-0 object-contain" />
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <Popover open={languageOpen} onOpenChange={setLanguageOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label={languageLabel}
                className="size-9 border border-transparent hover:border-[#019444] hover:bg-[#EEFFF4]"
              >
                <img src={langIcon} alt="" className="size-6" />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              align="end"
              sideOffset={8}
              className="w-[200px] gap-0 overflow-hidden rounded-2xl border border-gray-100 bg-white p-0 shadow-xl ring-0"
            >
              {locales.map((code) => {
                const active = code === locale
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      onLocaleChange(code)
                      setLanguageOpen(false)
                    }}
                    className={cn(
                      "flex w-full items-center border-l-[3px] px-5 py-3.5 text-left text-sm transition-colors",
                      active
                        ? "border-[#F65151] bg-[#FFE2E2] font-bold text-gray-900"
                        : "border-transparent bg-white font-medium text-gray-800 hover:bg-gray-50",
                    )}
                  >
                    {languageLabels[code]}
                  </button>
                )
              })}
            </PopoverContent>
          </Popover>

          <Button
            variant="ghost"
            size="icon"
            aria-label={closeLabel}
            onClick={onClose}
            className="size-10 text-foreground/70 hover:bg-[#FFE2E2] hover:text-[#D93B3B]"
          >
            <X className="size-6" />
          </Button>
        </div>
      </div>
    </header>
  )
}
