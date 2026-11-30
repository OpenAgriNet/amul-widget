import { useEffect, useMemo, useRef, useState } from "react"
import { List, MessagesSquare } from "lucide-react"

import type {
  AnonymousSessionResponse,
  ChatStreamEvent,
  PublicHostConfig,
  WidgetLocale,
} from "@openagrinet/amul-widget-contracts"
import { getHostConfig, startAnonymousSession, streamChat, WidgetApiError } from "@/api"
import { assistantDisplayText } from "@/chat-wire"
import { ChatInput } from "@/components/chat/chat-input"
import { MessageList, type ChatMessage } from "@/components/chat/message-list"
import { WelcomePanel } from "@/components/chat/welcome-panel"
import { WidgetHeader } from "@/components/chat/widget-header"
import { Button } from "@/components/ui/button"
import { widgetCopy } from "@/copy"
import { resolveHostId } from "@/host-id"

const hostId = resolveHostId(document, window.location.pathname)

// Cards on the welcome list: the fixed questions, then this many from the shuffled pool.
const POOL_CARD_COUNT = 4

function closeWidget(): void {
  if (window.parent !== window) {
    window.parent.postMessage({ type: "amul-widget:close", hostId }, "*")
  }
}

function shuffled<T>(items: readonly T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function App() {
  const [config, setConfig] = useState<PublicHostConfig | null>(null)
  const [session, setSession] = useState<AnonymousSessionResponse | null>(null)
  const [locale, setLocale] = useState<WidgetLocale>("gu")
  const [draft, setDraft] = useState("")
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [streamingId, setStreamingId] = useState<string | null>(null)
  // amul-ui AMUL-78: the question list can be reopened over a conversation without clearing it.
  const [showQuestionList, setShowQuestionList] = useState(false)
  const [status, setStatus] = useState<"loading" | "ready" | "sending" | "error">(
    hostId ? "loading" : "error",
  )
  const scrollRef = useRef<HTMLElement | null>(null)

  const copy = widgetCopy[locale]
  const enabledLocales = useMemo(
    () => config?.locales ?? (["en", "hi", "gu"] satisfies WidgetLocale[]),
    [config],
  )
  const questions = useMemo(
    () => [
      ...widgetCopy[locale].pinnedQuestions,
      ...shuffled(widgetCopy[locale].questionPool).slice(0, POOL_CARD_COUNT),
    ],
    [locale],
  )

  const sending = status === "sending"
  const hasConversation = messages.length > 0
  const showWelcome = !hasConversation || showQuestionList

  useEffect(() => {
    if (!hostId) return
    const controller = new AbortController()
    void (async () => {
      try {
        const hostConfig = await getHostConfig(hostId, controller.signal)
        setConfig(hostConfig)
        setLocale(hostConfig.default_locale)
        const anonymousSession = await startAnonymousSession(
          hostId,
          hostConfig.default_locale,
          controller.signal,
        )
        setSession(anonymousSession)
        setStatus("ready")
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          setStatus("error")
        }
      }
    })()
    return () => controller.abort()
  }, [])

  // As in the main chat: the question list opens at the top, and a new question scrolls the
  // conversation to its end. The widget's own scroller is moved rather than calling
  // scrollIntoView, which can also scroll the host page around the iframe.
  useEffect(() => {
    const scroller = scrollRef.current
    if (!scroller) return
    scroller.scrollTo({ top: showWelcome ? 0 : scroller.scrollHeight, behavior: "smooth" })
  }, [showWelcome, messages.length])

  const sendQuestion = async (question: string) => {
    const text = question.trim()
    if (!text || !session || sending) return

    const assistantId = crypto.randomUUID()
    setMessages((current) => [
      ...current,
      { id: crypto.randomUUID(), role: "user", text },
      { id: assistantId, role: "assistant", text: "" },
    ])
    setDraft("")
    setShowQuestionList(false)
    setStreamingId(assistantId)
    setStatus("sending")

    try {
      await streamChat(
        {
          conversation_id: session.session_id,
          message_id: assistantId,
          text,
          locale,
        },
        session.access_token,
        (event: ChatStreamEvent) => {
          if (event.event === "message.delta") {
            setMessages((current) =>
              current.map((message) =>
                message.id === assistantId
                  ? { ...message, text: message.text + event.data.text }
                  : message,
              ),
            )
          }
          if (event.event === "error") throw new WidgetApiError(event.data)
        },
      )
      setStatus("ready")
    } catch {
      setMessages((current) =>
        current.map((message) =>
          message.id === assistantId
            ? { ...message, text: copy.unavailable, failed: true }
            : message,
        ),
      )
      setStatus("error")
    } finally {
      setStreamingId(null)
    }
  }

  const displayMessages = useMemo(
    () =>
      messages.map((message) =>
        message.role === "assistant" && !message.failed
          ? { ...message, text: assistantDisplayText(message.text) }
          : message,
      ),
    [messages],
  )

  const questionListToggle = hasConversation ? (
    <div className="mb-2 flex justify-center">
      <Button
        type="button"
        variant="outline"
        disabled={sending}
        onClick={() => setShowQuestionList((open) => !open)}
        className="h-auto min-h-[44px] gap-2 rounded-full border-[#F65151] bg-white px-5 text-sm font-semibold text-[#F65151] hover:bg-[#FFE2E2] hover:text-[#D93B3B]"
      >
        {showQuestionList ? <MessagesSquare className="size-5" /> : <List className="size-5" />}
        {showQuestionList ? copy.backToConversation : copy.seeMoreQuestions}
      </Button>
    </div>
  ) : null

  return (
    <div className="layout-gradient relative flex h-svh w-full flex-col overflow-hidden text-foreground">
      <WidgetHeader
        locale={locale}
        locales={enabledLocales}
        onLocaleChange={setLocale}
        languageLabel={copy.language}
        closeLabel={copy.close}
        onClose={closeWidget}
        onBack={hasConversation && !showQuestionList ? () => setShowQuestionList(true) : undefined}
        backLabel={copy.backToQuestions}
        backDisabled={sending}
      />

      <main ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
        {status === "error" && !session ? (
          <section className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center">
            <img src="/AmulLogo.svg" alt="" className="size-16" />
            <p className="max-w-xs text-sm text-muted-foreground">{copy.unavailable}</p>
            <Button variant="outline" onClick={() => window.location.reload()}>
              {copy.retry}
            </Button>
          </section>
        ) : (
          <div className="mx-auto flex max-w-3xl flex-col gap-3 px-2 pt-3 pb-14">
            {showWelcome ? (
              <WelcomePanel
                welcome={copy.welcome}
                questions={questions}
                disabled={!session || sending}
                onAsk={(question) => void sendQuestion(question)}
              />
            ) : (
              <MessageList
                messages={displayMessages}
                streamingId={streamingId}
                labels={copy}
              />
            )}
          </div>
        )}
      </main>

      <ChatInput
        value={draft}
        onValueChange={setDraft}
        onSend={(text) => void sendQuestion(text)}
        placeholder={copy.placeholder}
        sendLabel={copy.send}
        footerNote={copy.disclaimer}
        loadingLabel="Loading..."
        disabled={!session}
        loading={sending}
        topAction={questionListToggle}
      />
    </div>
  )
}

export default App
