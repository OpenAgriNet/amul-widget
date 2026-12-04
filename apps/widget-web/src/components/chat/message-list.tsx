import { useEffect, useState } from "react"
import { Check, Copy } from "lucide-react"

import userAmul from "@/assets/userAmul.svg"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { MessageMarkdown } from "@/message-markdown"

export type ChatMessage = {
  id: string
  role: "user" | "assistant"
  // Display text: for answers, already stripped of wire frames by the caller.
  text: string
  failed?: boolean
}

type Labels = {
  copy: string
  copied: string
  loaderMessages: string[]
}

// amul-ui's AILoader: three dots and a message that moves on at 3 s and 6 s.
function AILoader({ messages }: { messages: string[] }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timers = [setTimeout(() => setIndex(1), 3000), setTimeout(() => setIndex(2), 6000)]
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="flex items-center gap-4 px-1 py-3" role="status">
      <div className="dot-loader flex h-8 w-8 shrink-0 items-center justify-center gap-1" aria-hidden="true">
        <span className="size-1.5 rounded-full bg-[#F65151]" />
        <span className="size-1.5 rounded-full bg-[#F65151]" />
        <span className="size-1.5 rounded-full bg-[#F65151]" />
      </div>
      <span className="text-base font-medium text-gray-500 italic">
        {messages[Math.min(index, messages.length - 1)]}
      </span>
    </div>
  )
}

function AssistantLabel() {
  return (
    <div className="flex items-center gap-2">
      <img src="/AmulLogo.svg" alt="" className="size-9 rounded-full object-contain" />
      <span className="text-sm font-semibold text-foreground">Amul AI</span>
    </div>
  )
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // A cross-origin frame gets the async clipboard only with allow="clipboard-write", which
    // sarlaben.ai's frame does not grant. The selection copy still works on the click.
    const area = document.createElement("textarea")
    area.value = text
    area.readOnly = true
    area.style.position = "fixed"
    area.style.opacity = "0"
    document.body.append(area)
    area.select()
    const copied = document.execCommand("copy")
    area.remove()
    return copied
  }
}

function CopyButton({ text, labels }: { text: string; labels: Labels }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1000)
    return () => clearTimeout(timer)
  }, [copied])

  return (
    <Button
      variant="ghost"
      size="icon"
      title={copied ? labels.copied : labels.copy}
      aria-label={copied ? labels.copied : labels.copy}
      className="h-10 w-12 rounded-none hover:bg-green-50"
      onClick={() => {
        void copyText(text).then(setCopied)
      }}
    >
      {copied ? (
        <Check className="size-4 text-[#F65151]" />
      ) : (
        <Copy className="size-4 text-[#F65151]" />
      )}
    </Button>
  )
}

function AssistantMessage({
  message,
  streaming,
  labels,
}: {
  message: ChatMessage
  streaming: boolean
  labels: Labels
}) {
  return (
    <div className="flex w-full flex-col items-start gap-1">
      <AssistantLabel />
      <div className="w-full pl-10">
        {!message.text ? (
          <AILoader messages={labels.loaderMessages} />
        ) : (
          // amul-ui's CardBubble. Its Listen and feedback buttons need TTS and telemetry
          // the widget does not have, so only Copy is kept, and only once the answer is complete.
          <div className="mb-8 w-full max-w-[95%]">
            <div className="relative overflow-hidden rounded-2xl bg-white p-3 shadow-sm">
              <div
                className={cn(
                  "text-base leading-snug break-words text-foreground",
                  message.failed && "text-red-500",
                )}
              >
                {message.failed ? message.text : <MessageMarkdown text={message.text} />}
              </div>
              {!streaming && !message.failed && (
                <div className="mt-3 flex flex-col">
                  <div className="-mx-3 h-px bg-gray-200" />
                  <div className="-mb-3 -ml-3 flex items-center">
                    <CopyButton text={message.text} labels={labels} />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// amul-ui's MessageChrome + TextBubble for the farmer's own question. The widget is anonymous,
// so the label row has the user glyph without a name.
function UserMessage({ message }: { message: ChatMessage }) {
  return (
    <div className="mb-4 flex w-full flex-col items-end gap-1">
      <div className="size-8 rounded-full bg-[#E2E2E2] p-[4px]">
        <img src={userAmul} alt="" className="size-full object-contain" />
      </div>
      <div className="max-w-full rounded-[20px] rounded-tr-md bg-[#FFE2E2] px-4 py-3 text-base text-black shadow-[1.6px_1.6px_9.6px_0px_#00000014]">
        <p className="leading-relaxed break-words whitespace-pre-wrap">{message.text}</p>
      </div>
    </div>
  )
}

type MessageListProps = {
  messages: ChatMessage[]
  streamingId: string | null
  labels: Labels
}

export function MessageList({ messages, streamingId, labels }: MessageListProps) {
  return (
    <ol className="flex flex-col gap-3" aria-live="polite">
      {messages.map((message) => (
        <li key={message.id}>
          {message.role === "user" ? (
            <UserMessage message={message} />
          ) : (
            <AssistantMessage
              message={message}
              streaming={message.id === streamingId}
              labels={labels}
            />
          )}
        </li>
      ))}
    </ol>
  )
}
