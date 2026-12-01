import {
  AudioLines,
  Circle,
  MapPin,
  MicOff,
  ScanFace,
  Square,
  Volume2,
} from "lucide-react"
import { useEffect, useMemo, useRef, useState } from "react"
import { interpretConsent, listenOnce, speak, speechRecognitionAvailable, stopSpeaking } from "../consentSpeech"
import { applyStageTransition, audioHeadline, blurHeadline, decideInitialPrivacy, initialPersonState, policyLabel } from "../privacyEngine"
import { CONSENT_PROMPTS } from "../scenarios"
import { PolicyMode, type ConsentAction, type PersonPrivacy, type PrivacyDecision, type Scenario } from "../types"
import { ConsentPanel } from "./ConsentPanel"

type Props = {
  scenario: Scenario
  onStop: (payload: {
    stageIndex: number
    people: Record<string, PersonPrivacy>
    decision: PrivacyDecision
    elapsedMs: number
  }) => void
  onBack: () => void
}

function formatTime(ms: number) {
  const s = Math.floor(ms / 1000)
  const m = Math.floor(s / 60)
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`
}

function applyAction(
  current: PersonPrivacy,
  action: ConsentAction,
  policy: PolicyMode,
): PersonPrivacy {
  if (action === "none" || action === "unclear") {
    return {
      ...current,
      responded: true,
      explicit: false,
      summary:
        policy === PolicyMode.OPT_IN
          ? "Silence / unclear — opt-in not granted; blur and mute remain"
          : "No opt-out requested — recording stays visible and audible",
    }
  }
  if (action === "blur_face") {
    return {
      faceBlurred: true,
      audioMuted: current.audioMuted,
      responded: true,
      explicit: true,
      summary: "Requested face blur",
    }
  }
  if (action === "mute_audio") {
    return {
      faceBlurred: current.faceBlurred,
      audioMuted: true,
      responded: true,
      explicit: true,
      summary: "Requested voice mute",
    }
  }
  if (action === "protect_both" || action === "deny_both") {
    return {
      faceBlurred: true,
      audioMuted: true,
      responded: true,
      explicit: true,
      summary: "Declined recording (face + voice)",
    }
  }
  if (action === "allow_face") {
    return {
      faceBlurred: false,
      audioMuted: current.audioMuted,
      responded: true,
      explicit: true,
      summary: "Opted in: face visible",
    }
  }
  if (action === "allow_audio") {
    return {
      faceBlurred: current.faceBlurred,
      audioMuted: false,
      responded: true,
      explicit: true,
      summary: "Opted in: voice audible",
    }
  }
  return {
    faceBlurred: false,
    audioMuted: false,
    responded: true,
    explicit: true,
    summary: "Opted in: face and voice",
  }
}

export function GlassesSim({ scenario, onStop, onBack }: Props) {
  const [stageIndex, setStageIndex] = useState(0)
  const stage = scenario.stages[stageIndex]
  const [decision, setDecision] = useState<PrivacyDecision>(() => decideInitialPrivacy(scenario.stages[0]))
  const [people, setPeople] = useState<Record<string, PersonPrivacy>>(() =>
    initialPersonState(scenario.stages[0], decideInitialPrivacy(scenario.stages[0])),
  )
  const [recording, setRecording] = useState(false)
  const [elapsedMs, setElapsedMs] = useState(0)
  const [stageMs, setStageMs] = useState(0)
  const [consentId, setConsentId] = useState<string | null>(null)
  const [prompted, setPrompted] = useState<Set<string>>(new Set())
  const [listening, setListening] = useState(false)
  const [lastHeard, setLastHeard] = useState<string | null>(null)
  const spokenRef = useRef<string | null>(null)

  const speechSupported = useMemo(() => speechRecognitionAvailable(), [])

  useEffect(() => {
    if (!recording) return
    const id = window.setInterval(() => {
      setElapsedMs((n) => n + 200)
      setStageMs((n) => n + 200)
    }, 200)
    return () => window.clearInterval(id)
  }, [recording])

  useEffect(() => {
    if (!recording || consentId) return
    if (decision.policy === PolicyMode.NO_PROMPT) return

    const next = stage.bystanders.find((b) => {
      if (!b.canTriggerConsent || b.alwaysProtected) return false
      if (b.faceSize < stage.faceSizeThreshold) return false
      if (stageMs < stage.persistenceThresholdMs) return false
      return !prompted.has(`${stage.id}:${b.id}`)
    })
    if (!next) return
    setPrompted((prev) => new Set(prev).add(`${stage.id}:${next.id}`))
    setConsentId(next.id)
    setLastHeard(null)
  }, [recording, consentId, stage, stageMs, prompted, decision.policy])

  useEffect(() => {
    if (!consentId) {
      spokenRef.current = null
      return
    }
    const key = `${stage.id}:${consentId}`
    if (spokenRef.current === key) return
    spokenRef.current = key
    const prompt = decision.policy === PolicyMode.OPT_IN ? CONSENT_PROMPTS.OPT_IN : CONSENT_PROMPTS.OPT_OUT
    void speak(prompt)
    return () => stopSpeaking()
  }, [consentId, stage.id, decision.policy])

  const consentPerson = stage.bystanders.find((b) => b.id === consentId)
  const audio = audioHeadline(Object.values(people))
  const blur = blurHeadline(Object.values(people))
  const faceStatus = blur === "off" ? "unblurred" : blur === "on" ? "blurred" : "mixed"

  function resolveConsent(action: ConsentAction) {
    if (!consentId) return
    setPeople((prev) => ({
      ...prev,
      [consentId]: applyAction(prev[consentId], action, decision.policy),
    }))
    setConsentId(null)
    setListening(false)
    stopSpeaking()
  }

  async function onListen() {
    setListening(true)
    const heard = await listenOnce()
    setListening(false)
    if (!heard) {
      setLastHeard(null)
      return
    }
    setLastHeard(heard)
    const action = interpretConsent(heard, decision.policy)
    if (action === "unclear") return
    resolveConsent(action)
  }

  function moveToCar() {
    const nextIndex = 1
    const nextStage = scenario.stages[nextIndex]
    const result = applyStageTransition(nextStage, people)
    setStageIndex(nextIndex)
    setDecision(result.decision)
    setPeople(result.people)
    setStageMs(0)
    setConsentId(null)
    stopSpeaking()
  }

  function toggleRecord() {
    if (recording) {
      stopSpeaking()
      onStop({ stageIndex, people, decision, elapsedMs })
      return
    }
    setRecording(true)
  }

  return (
    <div className="relative min-h-svh overflow-hidden bg-black text-[#ece8df]">
      <img src={stage.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-90" />
      <div className="vignette pointer-events-none absolute inset-0" />

      {stage.bystanders.map((person) => {
        const state = people[person.id]
        const active = person.id === consentId
        return (
          <div
            key={person.id}
            className={`absolute overflow-hidden rounded-[1.4rem] border-2 transition ${
              active ? "border-[#e09a5a] shadow-[0_0_0_6px_rgba(224,154,90,0.25)]" : "border-white/35"
            }`}
            style={{
              left: `${person.face.x}%`,
              top: `${person.face.y}%`,
              width: `${person.face.w}%`,
              height: `${person.face.h}%`,
            }}
          >
            <img
              src={person.portrait}
              alt={person.displayName}
              className={`h-full w-full object-cover transition duration-700 ${
                state?.faceBlurred ? "scale-110 blur-[12px]" : "blur-0"
              }`}
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/55 px-1.5 py-1 text-[10px]">
              <span className="truncate">{person.displayName}</span>
              <span className="flex items-center gap-1">
                {state?.faceBlurred ? <ScanFace className="h-3 w-3" /> : null}
                {state?.audioMuted ? <MicOff className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
              </span>
            </div>
          </div>
        )
      })}

      {stage.extras?.map((extra) => (
        <div
          key={extra.id}
          className="absolute flex items-center justify-center rounded-md border-2 border-amber-200 bg-black/65 font-mono text-sm tracking-[0.35em] text-amber-100"
          style={{
            left: `${extra.x}%`,
            top: `${extra.y}%`,
            width: `${extra.w}%`,
            height: `${extra.h}%`,
          }}
        >
          {extra.label}
        </div>
      ))}

      <header className="absolute left-4 right-4 top-4 z-10 flex flex-col items-start gap-2 sm:flex-row sm:justify-between">
        <div className="hud-panel rounded-2xl px-4 py-3">
          <div className="flex items-center gap-2 text-xs">
            {recording ? (
              <span className="flex items-center gap-1 font-medium text-red-400">
                <Circle className="h-2.5 w-2.5 fill-red-500 text-red-500" /> REC
              </span>
            ) : (
              <span className="text-[#b7b0a3]">STANDBY</span>
            )}
            <span className="font-mono text-lg text-[#f6f1e6]">{formatTime(elapsedMs)}</span>
          </div>
        </div>
        <div className="grid w-full grid-cols-2 gap-2 text-xs sm:w-auto sm:max-w-[min(34rem,65vw)]">
          <div className="hud-panel min-w-0 rounded-2xl px-3 py-3 sm:px-4">
            <p className="flex items-center gap-1 text-[10px] tracking-[0.2em] uppercase text-[#e09a5a]">
              <MapPin className="h-3 w-3" /> GPS
            </p>
            <p className="mt-1 text-[#f6f1e6]">{stage.gps.label}</p>
            <p className="mt-1 break-words font-mono text-[10px] text-[#8f887c]">{stage.gps.coords}</p>
          </div>
          <div className="hud-panel min-w-0 rounded-2xl px-3 py-3 sm:px-4">
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#e09a5a]">Computer vision</p>
            <p className="mt-1 text-[#f6f1e6]">{stage.environment}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {stage.computerVision.map((tag) => (
                <span key={tag} className="rounded-full bg-white/8 px-2 py-0.5 text-[10px]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      <aside className="absolute right-4 top-52 z-10 w-64 max-w-[calc(100%-2rem)] space-y-2 sm:top-36 sm:w-72">
        <p className="hud-panel rounded-2xl px-3 py-3 text-xs leading-relaxed text-[#ece8df]">
          {decision.explanation}
        </p>
        <div className="hud-panel rounded-2xl px-3 py-3 text-xs">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#e09a5a]">Privacy</p>
          <p className="mt-1">{policyLabel(decision.policy)}</p>
          <p className="mt-2 flex items-center gap-1">
            <ScanFace className="h-3.5 w-3.5" /> Faces {faceStatus}
          </p>
          <p className="mt-1 flex items-center gap-1">
            <AudioLines className="h-3.5 w-3.5" /> Audio {audio}
          </p>
        </div>
        {scenario.id === "marketplace" && stageIndex === 0 ? (
          <button
            type="button"
            onClick={moveToCar}
            className="w-full rounded-2xl bg-[#e09a5a] px-3 py-2 text-xs font-medium text-[#1a120c]"
          >
            Move to car
          </button>
        ) : null}
      </aside>

      {consentPerson ? (
        <ConsentPanel
          person={consentPerson}
          policy={decision.policy}
          listening={listening}
          lastHeard={lastHeard}
          speechSupported={speechSupported}
          onChoose={(phrase) => resolveConsent(interpretConsent(phrase, decision.policy))}
          onListen={() => void onListen()}
          onSilence={() => resolveConsent("none")}
        />
      ) : null}

      <footer className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-3 pb-4 pt-6">
        {!recording ? (
          <p className="rounded-full bg-black/55 px-3 py-1.5 text-[11px] text-[#f6f1e6]">
            Click the recording button to start. Click again to stop and review.
          </p>
        ) : null}
        <button
          type="button"
          onClick={toggleRecord}
          className={`flex h-16 w-16 items-center justify-center rounded-full border-4 ${
            recording ? "border-white bg-red-600" : "border-white/80 bg-white/15"
          }`}
          aria-label={recording ? "Stop recording" : "Start recording"}
        >
          {recording ? <Square className="h-5 w-5 fill-white text-white" /> : <Circle className="h-8 w-8 fill-red-500 text-red-500" />}
        </button>
        <div className="flex items-center gap-4 text-[11px] text-[#b7b0a3]">
          <button type="button" onClick={onBack} className="underline-offset-2 hover:underline">
            Leave scenario
          </button>
          <span className="max-w-xl text-center text-[10px] leading-snug text-[#8f887c]">
            Simulation only. Blur and mute are overlays on predefined images, not live camera processing. No GPS or
            camera access is used.
          </span>
        </div>
      </footer>
    </div>
  )
}
