import { AudioLines, MapPin, RotateCcw, ScanFace, Sparkles } from "lucide-react"
import { audioHeadline, blurHeadline, policyLabel } from "../privacyEngine"
import type { PersonPrivacy, PrivacyDecision, Scenario, StageConfig } from "../types"

type Props = {
  scenario: Scenario
  stage: StageConfig
  decision: PrivacyDecision
  people: Record<string, PersonPrivacy>
  elapsedLabel: string
  onRestart: () => void
  nextScenario: Scenario | undefined
  onContinue: () => void
  onMenu: () => void
}

export function RecordingPreview({
  scenario,
  stage,
  decision,
  people,
  elapsedLabel,
  onRestart,
  nextScenario,
  onContinue,
  onMenu,
}: Props) {
  const list = stage.bystanders.map((b) => ({ bystander: b, state: people[b.id] }))
  const audio = audioHeadline(list.map((x) => x.state).filter(Boolean) as PersonPrivacy[])
  const blur = blurHeadline(list.map((x) => x.state).filter(Boolean) as PersonPrivacy[])

  return (
    <div className="min-h-svh bg-[#0b0c10] px-4 py-8 text-[#ece8df]">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <section>
          <p className="text-xs tracking-[0.24em] uppercase text-[#e09a5a]">Recording preview · {elapsedLabel}</p>
          <h1 className="font-display mt-2 text-3xl text-[#f6f1e6]">{scenario.name}</h1>
          <p className="mt-1 text-sm text-[#b7b0a3]">{stage.label}</p>
          <div className="relative mt-5 overflow-hidden rounded-3xl border border-[#f5e6c4]/12">
            <img src={stage.image} alt="" className="h-[420px] w-full object-cover" />
            {stage.bystanders.map((person) => {
              const state = people[person.id]
              return (
                <div
                  key={person.id}
                  className="absolute overflow-hidden rounded-2xl border border-white/20"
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
                    className={`h-full w-full object-cover transition duration-500 ${state?.faceBlurred ? "scale-110 blur-[10px]" : "blur-0"}`}
                  />
                </div>
              )
            })}
            {stage.extras?.map((extra) => (
              <div
                key={extra.id}
                className="absolute flex items-center justify-center rounded-md border-2 border-white bg-black/70 font-mono text-xs tracking-[0.3em] text-white"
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
          </div>
        </section>

        <aside className="space-y-4">
          <div className="hud-panel rounded-2xl p-5">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#e09a5a]">Why these settings</p>
            <p className="mt-2 text-sm leading-relaxed text-[#ece8df]">{decision.explanation}</p>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="text-[#8f887c]">Policy</dt>
                <dd>{policyLabel(decision.policy)}</dd>
              </div>
              <div>
                <dt className="text-[#8f887c]">Face blur</dt>
                <dd className="flex items-center gap-1">
                  <ScanFace className="h-3 w-3" /> {blur}
                </dd>
              </div>
              <div>
                <dt className="text-[#8f887c]">Audio</dt>
                <dd className="flex items-center gap-1">
                  <AudioLines className="h-3 w-3" /> {audio}
                </dd>
              </div>
              <div>
                <dt className="text-[#8f887c]">GPS</dt>
                <dd className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" /> {stage.gps.classification}
                </dd>
              </div>
            </dl>
          </div>

          <div className="hud-panel rounded-2xl p-5">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#e09a5a]">Simulated evidence</p>
            <p className="mt-2 text-sm">{stage.gps.label}</p>
            <p className="font-mono text-xs text-[#b7b0a3]">{stage.gps.coords}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {stage.computerVision.map((tag) => (
                <span key={tag} className="rounded-full bg-white/8 px-2 py-1 text-[11px]">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="hud-panel rounded-2xl p-5">
            <p className="mb-3 flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase text-[#e09a5a]">
              <Sparkles className="h-3 w-3" /> Bystander consent
            </p>
            <ul className="space-y-3">
              {list.map(({ bystander, state }) => (
                <li key={bystander.id} className="flex gap-3 text-sm">
                  <img src={bystander.portrait} alt="" className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <p className="font-medium text-[#f6f1e6]">
                      {bystander.displayName}{" "}
                      <span className="text-xs font-normal text-[#8f887c]">{bystander.role}</span>
                    </p>
                    <p className="text-xs text-[#b7b0a3]">
                      Face {state?.faceBlurred ? "blurred" : "visible"} · Voice {state?.audioMuted ? "muted" : "audible"}
                    </p>
                    <p className="text-xs text-[#8f887c]">{state?.summary}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex min-w-36 flex-1 items-center justify-center gap-2 rounded-full bg-[#e09a5a] px-4 py-2.5 text-sm font-medium text-[#1a120c]"
            >
              <RotateCcw className="h-4 w-4" /> Restart scenario
            </button>
            {nextScenario ? (
              <button
                type="button"
                onClick={onContinue}
                className="min-w-36 flex-1 rounded-full border border-[#e09a5a]/60 px-4 py-2.5 text-sm text-[#f6f1e6] hover:bg-white/5"
              >
                Continue journey <span className="block text-[10px] text-[#b7b0a3]">Next: {nextScenario.name}</span>
              </button>
            ) : null}
            <button
              type="button"
              onClick={onMenu}
              className="min-w-36 flex-1 rounded-full border border-[#f5e6c4]/25 px-4 py-2.5 text-sm"
            >
              Journey menu
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
