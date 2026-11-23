import { PolicyMode, type PersonPrivacy, type PrivacyDecision, type StageConfig } from "./types"

export function isIdentifiable(stage: StageConfig, bystanderId: string): boolean {
  const person = stage.bystanders.find((b) => b.id === bystanderId)
  if (!person || person.alwaysProtected) return false
  return person.faceSize >= stage.faceSizeThreshold
}

export function decideInitialPrivacy(stage: StageConfig): PrivacyDecision {
  const identifiable = stage.bystanders.filter(
    (b) => !b.alwaysProtected && b.faceSize >= stage.faceSizeThreshold,
  )

  if (stage.policy === PolicyMode.NO_PROMPT || identifiable.length === 0) {
    return {
      policy: PolicyMode.NO_PROMPT,
      facesBlurred: false,
      audioMuted: false,
      identifiableCount: identifiable.length,
      explanation:
        identifiable.length === 0
          ? `${stage.explanation} No face meets the configured size threshold, so the system stays in NO_PROMPT and does not interrupt documentation.`
          : stage.explanation,
    }
  }

  if (stage.policy === PolicyMode.OPT_IN) {
    return {
      policy: PolicyMode.OPT_IN,
      facesBlurred: true,
      audioMuted: true,
      identifiableCount: identifiable.length,
      explanation: stage.explanation,
    }
  }

  return {
    policy: PolicyMode.OPT_OUT,
    facesBlurred: false,
    audioMuted: false,
    identifiableCount: identifiable.length,
    explanation: stage.explanation,
  }
}

export function initialPersonState(stage: StageConfig, decision: PrivacyDecision): Record<string, PersonPrivacy> {
  const next: Record<string, PersonPrivacy> = {}
  for (const person of stage.bystanders) {
    if (person.alwaysProtected) {
      next[person.id] = {
        faceBlurred: true,
        audioMuted: true,
        responded: false,
        explicit: false,
        summary: "Incidental bystander — protections locked on",
      }
      continue
    }
    next[person.id] = {
      faceBlurred: decision.facesBlurred,
      audioMuted: decision.audioMuted,
      responded: false,
      explicit: false,
      summary:
        decision.policy === PolicyMode.OPT_IN
          ? "Default opt-in protections (blur + mute)"
          : decision.policy === PolicyMode.NO_PROMPT
            ? "No consent prompt — below identification threshold"
            : "Default opt-out recording (visible + audible)",
    }
  }
  return next
}

export function applyStageTransition(
  stage: StageConfig,
  previous: Record<string, PersonPrivacy>,
): { decision: PrivacyDecision; people: Record<string, PersonPrivacy> } {
  const decision = decideInitialPrivacy(stage)
  const defaults = initialPersonState(stage, decision)
  const people: Record<string, PersonPrivacy> = { ...previous }

  for (const person of stage.bystanders) {
    const prior = previous[person.id]
    if (person.alwaysProtected) {
      people[person.id] = defaults[person.id]
      continue
    }
    if (prior?.explicit) {
      people[person.id] = {
        ...prior,
        summary: `${prior.summary} · moved to ${stage.label}; explicit choice kept`,
      }
      continue
    }
    people[person.id] = defaults[person.id]
  }

  return { decision, people }
}

export function audioHeadline(people: PersonPrivacy[]): "enabled" | "muted" | "mixed" {
  if (people.length === 0) return "enabled"
  const unmuted = people.filter((p) => !p.audioMuted).length
  if (unmuted === 0) return "muted"
  if (unmuted === people.length) return "enabled"
  return "mixed"
}

export function blurHeadline(people: PersonPrivacy[]): "off" | "on" | "mixed" {
  if (people.length === 0) return "off"
  const blurred = people.filter((p) => p.faceBlurred).length
  if (blurred === 0) return "off"
  if (blurred === people.length) return "on"
  return "mixed"
}

export function policyLabel(policy: PolicyMode): string {
  if (policy === PolicyMode.OPT_IN) return "Opt-in"
  if (policy === PolicyMode.NO_PROMPT) return "No prompt"
  return "Opt-out"
}
