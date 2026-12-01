import { ArrowLeft, CircleHelp, Play } from "lucide-react"
import type { Scenario, ScenarioJourney } from "../types"

type Props = {
  scenario: Scenario
  journey: ScenarioJourney | undefined
  chapter: number
  onStart: () => void
  onBack: () => void
}

export function ScenarioIntro({ scenario, journey, chapter, onStart, onBack }: Props) {
  return (
    <main className="flex min-h-svh items-center justify-center bg-[#0b0c10] px-5 py-10 text-[#ece8df]">
      <section className="hud-panel w-full max-w-2xl rounded-3xl p-6 sm:p-9">
        <button
          type="button"
          onClick={onBack}
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#b7b0a3] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to journeys
        </button>

        {journey ? (
          <p className="text-xs tracking-[0.2em] uppercase text-[#e09a5a]">
            {journey.name} · Scene {chapter} of {journey.scenarioIds.length}
          </p>
        ) : null}
        <h1 className="font-display mt-2 text-4xl text-[#f6f1e6]">{scenario.name}</h1>
        <p className="mt-4 text-base leading-relaxed text-[#c8c0b3]">{scenario.description}</p>

        <div className="mt-7 rounded-2xl border border-[#f5e6c4]/12 bg-black/20 p-5">
          <h2 className="flex items-center gap-2 text-sm font-medium text-[#f6f1e6]">
            <CircleHelp className="h-4 w-4 text-[#e09a5a]" /> How to use this demo
          </h2>
          <ol className="mt-3 list-inside list-decimal space-y-2 text-sm leading-relaxed text-[#b7b0a3]">
            <li>Click the recording button to start the scene; click it again to stop and review.</li>
            <li>When a consent prompt appears, choose a response or use voice input if available.</li>
            {/* <li>In the Marketplace scene, use “Move to car” to see privacy settings change with location.</li> */}
          </ol>
          <p className="mt-4 text-xs leading-relaxed text-[#8f887c]">
            This is a simulation using predefined images. No camera or GPS is accessed. Continue to show the scene
            visuals.
          </p>
        </div>

        <button
          type="button"
          onClick={onStart}
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e09a5a] px-5 py-3 font-medium text-[#1a120c] transition hover:bg-[#edab70]"
        >
          <Play className="h-4 w-4 fill-current" /> Start scenario
        </button>
      </section>
    </main>
  )
}
