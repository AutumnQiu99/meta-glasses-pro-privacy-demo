import { Mic, Volume2 } from "lucide-react"
import { CONSENT_PROMPTS, OPT_IN_REPLIES, OPT_OUT_REPLIES } from "../scenarios"
import { PolicyMode, type Bystander } from "../types"

type Props = {
  person: Bystander
  policy: PolicyMode
  listening: boolean
  lastHeard: string | null
  speechSupported: boolean
  onChoose: (phrase: string) => void
  onListen: () => void
  onSilence: () => void
}

export function ConsentPanel({
  person,
  policy,
  listening,
  lastHeard,
  speechSupported,
  onChoose,
  onListen,
  onSilence,
}: Props) {
  const optIn = policy === PolicyMode.OPT_IN
  const prompt = optIn ? CONSENT_PROMPTS.OPT_IN : CONSENT_PROMPTS.OPT_OUT
  const replies = optIn ? OPT_IN_REPLIES : OPT_OUT_REPLIES

  return (
    <div className="hud-panel pointer-events-auto absolute inset-x-4 bottom-28 z-20 mx-auto max-w-xl rounded-3xl p-5 shadow-2xl">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-[10px] tracking-[0.22em] uppercase text-[#e09a5a]">
          Verbal consent · {person.displayName}
        </p>
        <span className="rounded-full border border-[#f5e6c4]/20 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#d9c7a3]">
          {person.role}
        </span>
      </div>
      <div className="mb-4 flex items-start gap-2 text-sm leading-relaxed text-[#f6f1e6]">
        <Volume2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e09a5a]" />
        <p>{prompt}</p>
      </div>
      {speechSupported ? (
        <button
          type="button"
          onClick={onListen}
          className={`mb-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs ${
            listening ? "bg-[#c45c26] text-white" : "bg-white/10 text-[#ece8df]"
          }`}
        >
          <Mic className="h-3.5 w-3.5" />
          {listening ? "Listening…" : "Reply by voice"}
        </button>
      ) : (
        <p className="mb-3 text-xs text-[#b7b0a3]">Voice recognition isn’t available here — use a spoken-style reply below.</p>
      )}
      {lastHeard ? <p className="mb-3 text-xs italic text-[#d9c7a3]">Heard: “{lastHeard}”</p> : null}
      <div className="flex flex-wrap gap-2">
        {replies.map((phrase) => (
          <button
            key={phrase}
            type="button"
            onClick={() => onChoose(phrase)}
            className="rounded-full border border-[#f5e6c4]/20 px-3 py-1.5 text-left text-xs text-[#ece8df] hover:border-[#e09a5a] hover:text-white"
          >
            “{phrase}”
          </button>
        ))}
        <button
          type="button"
          onClick={onSilence}
          className="rounded-full border border-dashed border-[#f5e6c4]/20 px-3 py-1.5 text-xs text-[#b7b0a3] hover:border-[#e09a5a]"
        >
          No response / silence
        </button>
      </div>
    </div>
  )
}
