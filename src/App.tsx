import { useMemo, useState } from "react"
import { GlassesSim } from "./components/GlassesSim"
import { LandingPage } from "./components/LandingPage"
import { RecordingPreview } from "./components/RecordingPreview"
import { SCENARIOS } from "./scenarios"
import type { PersonPrivacy, PrivacyDecision } from "./types"

type Screen = "menu" | "sim" | "preview"

function formatTime(ms: number) {
  const s = Math.floor(ms / 1000)
  const m = Math.floor(s / 60)
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("menu")
  const [scenarioId, setScenarioId] = useState<string | null>(null)
  const [stageIndex, setStageIndex] = useState(0)
  const [people, setPeople] = useState<Record<string, PersonPrivacy>>({})
  const [decision, setDecision] = useState<PrivacyDecision | null>(null)
  const [elapsedMs, setElapsedMs] = useState(0)
  const [simKey, setSimKey] = useState(0)

  const scenario = useMemo(
    () => SCENARIOS.find((s) => s.id === scenarioId) ?? null,
    [scenarioId],
  )

  if (screen === "menu") {
    return (
      <LandingPage
        scenarios={SCENARIOS}
        onSelect={(id) => {
          setScenarioId(id)
          setScreen("sim")
          setSimKey((n) => n + 1)
        }}
      />
    )
  }

  if (!scenario) {
    return (
      <LandingPage
        scenarios={SCENARIOS}
        onSelect={(id) => {
          setScenarioId(id)
          setScreen("sim")
        }}
      />
    )
  }

  if (screen === "preview" && decision) {
    const stage = scenario.stages[stageIndex]
    return (
      <RecordingPreview
        scenario={scenario}
        stage={stage}
        decision={decision}
        people={people}
        elapsedLabel={formatTime(elapsedMs)}
        onRestart={() => {
          setScreen("sim")
          setSimKey((n) => n + 1)
        }}
        onMenu={() => {
          setScreen("menu")
          setScenarioId(null)
        }}
      />
    )
  }

  return (
    <GlassesSim
      key={`${scenario.id}-${simKey}`}
      scenario={scenario}
      onBack={() => {
        setScreen("menu")
        setScenarioId(null)
      }}
      onStop={(payload) => {
        setStageIndex(payload.stageIndex)
        setPeople(payload.people)
        setDecision(payload.decision)
        setElapsedMs(payload.elapsedMs)
        setScreen("preview")
      }}
    />
  )
}
