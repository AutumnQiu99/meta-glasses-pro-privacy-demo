import { PolicyMode, type ConsentAction } from "./types"

export function interpretConsent(transcript: string, policy: PolicyMode): ConsentAction {
  const t = transcript.toLowerCase().replace(/[’']/g, "'")
  if (!t.trim()) return "none"

  const no = /\bno\b|don't want|do not want|leave me out|exclude me/.test(t)
  const yes = /\byes\b|sure|okay|ok\b|please do|go ahead|that's fine|thats fine/.test(t)
  const face = /face|blur|show my face|don't show|do not show/.test(t)
  const voice = /voice|audio|mute|sound|record my voice/.test(t)
  const both =
    /don't want to be recorded|do not want to be recorded|record me\b|both|everything|all of (it|me)|neither/.test(t)

  if (policy === PolicyMode.OPT_IN) {
    if (no) return "deny_both"
    if (yes && face && !voice) return "allow_face"
    if (yes && voice && !face) return "allow_audio"
    if (yes && (both || (face && voice) || /record me/.test(t))) return "allow_both"
    if (/show my face/.test(t)) return "allow_face"
    if (/record my voice/.test(t)) return "allow_audio"
    if (/record me/.test(t)) return "allow_both"
    if (yes) return "unclear"
    return "unclear"
  }

  if (no || both) return "protect_both"
  if (face && voice) return "protect_both"
  if (face) return "blur_face"
  if (voice) return "mute_audio"
  return "unclear"
}

export function speak(text: string): Promise<void> {
  return new Promise((resolve) => {
    if (!("speechSynthesis" in window)) {
      resolve()
      return
    }
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text)
    utter.rate = 1
    utter.pitch = 1
    utter.onend = () => resolve()
    utter.onerror = () => resolve()
    window.speechSynthesis.speak(utter)
  })
}

export function stopSpeaking() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel()
}

type SpeechRec = {
  lang: string
  interimResults: boolean
  continuous: boolean
  start: () => void
  stop: () => void
  abort: () => void
  onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
}

function recognitionCtor(): (new () => SpeechRec) | null {
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRec
    webkitSpeechRecognition?: new () => SpeechRec
  }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

export function speechRecognitionAvailable(): boolean {
  return recognitionCtor() !== null
}

export function listenOnce(timeoutMs = 8000): Promise<string | null> {
  const Ctor = recognitionCtor()
  if (!Ctor) return Promise.resolve(null)

  return new Promise((resolve) => {
    const rec = new Ctor()
    rec.lang = "en-US"
    rec.interimResults = false
    rec.continuous = false
    let settled = false

    const finish = (value: string | null) => {
      if (settled) return
      settled = true
      try {
        rec.stop()
      } catch {
        /* ignore */
      }
      resolve(value)
    }

    const timer = window.setTimeout(() => finish(null), timeoutMs)
    rec.onresult = (ev) => {
      const said = ev.results[0]?.[0]?.transcript ?? ""
      window.clearTimeout(timer)
      finish(said)
    }
    rec.onerror = () => {
      window.clearTimeout(timer)
      finish(null)
    }
    rec.onend = () => {
      window.clearTimeout(timer)
      finish(null)
    }
    try {
      rec.start()
    } catch {
      window.clearTimeout(timer)
      finish(null)
    }
  })
}
