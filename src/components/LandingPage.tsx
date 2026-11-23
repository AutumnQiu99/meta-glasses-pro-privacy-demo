import { ArrowUpRight, Eye, MapPin, Shield } from "lucide-react"
import type { Scenario } from "../types"

type Props = {
  scenarios: Scenario[]
  onSelect: (id: string) => void
}

const accessLabel: Record<Scenario["access"], string> = {
  public: "Public",
  private: "Private",
  mixed: "Private → public",
}

export function LandingPage({ scenarios, onSelect }: Props) {
  return (
    <div className="min-h-svh bg-[#0b0c10] text-[#ece8df]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#c45c26]/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#3d5a80]/20 blur-3xl" />
      </div>

      <header className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2 text-sm tracking-[0.22em] uppercase text-[#d9c7a3]">
          <Eye className="h-4 w-4" />
          Lens & Limits
        </div>
        <p className="hidden text-xs text-[#b7b0a3] sm:block">17-200 privacy prototype · simulation only</p>
      </header>

      <main className="relative mx-auto max-w-6xl px-6 pb-16">
        <section className="grid gap-10 pb-14 pt-4 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="mb-3 text-xs tracking-[0.28em] uppercase text-[#e09a5a]">Meta AI glasses · privacy simulator</p>
            <h1 className="font-display text-4xl leading-[1.08] text-[#f6f1e6] sm:text-6xl">
              Record the world.
              <span className="block italic text-[#e09a5a]">Ask who else is in it.</span>
            </h1>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#c8c0b3]">
            Wearable cameras are convenient. Bystanders still have privacy rights. This prototype walks through six
            first-person scenes and shows how context — GPS, computer vision, and spoken consent — could change what
            gets saved.
          </p>
        </section>

        <section className="mb-10 grid gap-3 sm:grid-cols-3">
          {[
            { icon: MapPin, title: "Simulated GPS", body: "Public street, private porch, hospital — policy follows place." },
            { icon: Eye, title: "Computer vision", body: "Faces, rooms, plates, and distance are predefined, not live." },
            { icon: Shield, title: "Opt-in / opt-out", body: "Protections and prompts switch with the environment." },
          ].map((item) => (
            <div key={item.title} className="hud-panel rounded-2xl px-4 py-4">
              <item.icon className="mb-2 h-4 w-4 text-[#e09a5a]" />
              <p className="text-sm font-medium text-[#f6f1e6]">{item.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#b7b0a3]">{item.body}</p>
            </div>
          ))}
        </section>

        <h2 className="mb-4 text-sm tracking-[0.2em] uppercase text-[#b7b0a3]">Six scenarios</h2>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {scenarios.map((scene, index) => (
            <button
              key={scene.id}
              type="button"
              onClick={() => onSelect(scene.id)}
              className="group overflow-hidden rounded-3xl border border-[#f5e6c4]/12 bg-[#14161c] text-left transition hover:-translate-y-0.5 hover:border-[#e09a5a]/50"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={scene.thumbnail}
                  alt=""
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14161c] to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2 py-1 text-[10px] tracking-widest text-[#f6f1e6]">
                  0{index + 1}
                </span>
              </div>
              <div className="space-y-3 px-5 pb-5 pt-2">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-[#f5e6c4]/15 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#d9c7a3]">
                    {scene.setting}
                  </span>
                  <span className="rounded-full border border-[#f5e6c4]/15 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#d9c7a3]">
                    {accessLabel[scene.access]}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl text-[#f6f1e6]">{scene.name}</h3>
                    <p className="mt-1 text-xs italic text-[#e09a5a]">{scene.tagline}</p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#e09a5a] opacity-0 transition group-hover:opacity-100" />
                </div>
                <p className="text-sm leading-relaxed text-[#b7b0a3]">{scene.description}</p>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-12 max-w-3xl text-xs leading-relaxed text-[#8f887c]">
          Simulation disclaimer: this is not Meta hardware and does not access your camera, GPS, or microphone except
          optionally for spoken consent. Face blur and audio mute are overlays on predefined images, illustrating what
          a glasses POV might look like after proposed privacy processing.
        </p>
      </main>
    </div>
  )
}
