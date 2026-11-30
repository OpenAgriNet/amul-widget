import type { KeyboardEvent, ReactNode } from "react"

import sendIcon from "@/assets/send.svg"
import sendAmul from "@/assets/sendAmul.svg"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

type ChatInputProps = {
  value: string
  onValueChange: (value: string) => void
  onSend: (text: string) => void
  placeholder: string
  sendLabel: string
  footerNote: string
  loadingLabel: string
  // Not ready yet (no session) or failed to start.
  disabled?: boolean
  // An answer is on its way.
  loading?: boolean
  // Rendered above the input (amul-ui AMUL-78: the question-list pill).
  topAction?: ReactNode
}

// amul-ui's ChatInput without the microphone: the widget BFF has no speech-to-text endpoint.
export function ChatInput({
  value,
  onValueChange,
  onSend,
  placeholder,
  sendLabel,
  footerNote,
  loadingLabel,
  disabled = false,
  loading = false,
  topAction,
}: ChatInputProps) {
  const canSend = value.trim().length > 0
  const ready = canSend && !disabled && !loading

  const submit = () => {
    if (!ready) return
    onSend(value.trim())
  }

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      submit()
    }
  }

  return (
    <div className="shrink-0 border-t border-[#E3E3E3]">
      <div className="mx-auto w-full max-w-3xl px-2 pt-2 pb-[calc(env(safe-area-inset-bottom,0px)+0.75rem)]">
        {topAction}
        <div
          className={cn(
            "relative flex min-h-[50px] min-w-0 flex-1 items-stretch gap-2 rounded-[16px] border bg-white shadow-sm transition-colors duration-200",
            canSend ? "border-black" : "border-gray-300",
            loading && "cursor-not-allowed bg-gray-50 opacity-80",
          )}
        >
          {loading && (
            <div className="absolute inset-0 z-10 ml-4 flex items-center justify-start rounded-[16px] bg-white">
              <div className="flex items-center gap-2">
                <div className="dot-loader flex h-8 w-8 items-center justify-center gap-1" aria-hidden="true">
                  <span className="size-1.5 rounded-full bg-gray-400" />
                  <span className="size-1.5 rounded-full bg-gray-400" />
                  <span className="size-1.5 rounded-full bg-gray-400" />
                </div>
                <span className="text-base text-gray-500">{loadingLabel}</span>
              </div>
            </div>
          )}
          <Textarea
            value={value}
            onChange={(event) => onValueChange(event.target.value)}
            onKeyDown={onKeyDown}
            disabled={disabled || loading}
            placeholder={loading ? "" : placeholder}
            aria-label={placeholder}
            rows={1}
            className={cn(
              "mx-4 block max-h-[140px] min-h-[50px] min-w-0 flex-1 resize-none overflow-y-auto rounded-none border-0 bg-transparent px-0 py-[13px] text-base leading-6 break-words whitespace-pre-wrap shadow-none",
              "focus-visible:ring-0 focus-visible:ring-offset-0 disabled:bg-transparent disabled:opacity-100",
              "placeholder:leading-6 placeholder:text-gray-400",
              (disabled || loading) && "cursor-not-allowed",
            )}
          />
          <div
            className={cn(
              "flex w-12 items-stretch justify-center rounded-l-none rounded-r-[16px] transition-colors duration-200",
              ready ? "brand-gradient" : "bg-gray-200",
            )}
          >
            <Button
              type="button"
              size="icon"
              variant="ghost"
              aria-label={sendLabel}
              disabled={!ready}
              onClick={submit}
              className={cn(
                "h-full w-12 rounded-l-none rounded-r-[16px] shadow-none hover:bg-transparent focus-visible:ring-0 disabled:opacity-100",
                ready ? "text-white" : "cursor-not-allowed text-gray-500",
              )}
            >
              <img
                src={ready ? sendAmul : sendIcon}
                alt=""
                className={cn("size-5", ready && "animate-earthquake")}
              />
            </Button>
          </div>
        </div>
        <div className="mt-3 text-center text-[13px] text-muted-foreground">{footerNote}</div>
      </div>
    </div>
  )
}
