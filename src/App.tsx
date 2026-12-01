import { useMemo, useState } from "react"
import { GlassesSim } from "./components/GlassesSim"
import { LandingPage } from "./components/LandingPage"
import { RecordingPreview } from "./components/RecordingPreview"
import { ScenarioIntro } from "./components/ScenarioIntro"
import { SCENARIOS, SCENARIO_JOURNEYS } from "./scenarios"
import type { PersonPrivacy, PrivacyDecision } from "./types"

type Screen = "menu" | "intro" | "sim" | "preview"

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
        journeys={SCENARIO_JOURNEYS}
        onSelect={(id) => {
          setScenarioId(id)
          setScreen("intro")
        }}
      />
    )
  }

  if (!scenario) {
    return (
      <LandingPage
        scenarios={SCENARIOS}
        journeys={SCENARIO_JOURNEYS}
        onSelect={(id) => {
          setScenarioId(id)
          setScreen("intro")
        }}
      />
    )
  }

  const journey = SCENARIO_JOURNEYS.find((item) => item.scenarioIds.includes(scenario.id))
  const chapter = journey?.scenarioIds.indexOf(scenario.id) ?? -1
  const nextScenarioId = journey?.scenarioIds[chapter + 1]
  const nextScenario = SCENARIOS.find((item) => item.id === nextScenarioId)

  if (screen === "intro") {
    return (
      <ScenarioIntro
        scenario={scenario}
        journey={journey}
        chapter={chapter + 1}
        onStart={() => {
          setScreen("sim")
          setSimKey((n) => n + 1)
        }}
        onBack={() => {
          setScreen("menu")
          setScenarioId(null)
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
        nextScenario={nextScenario}
        onContinue={() => {
          if (!nextScenario) return
          setScenarioId(nextScenario.id)
          setScreen("intro")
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
