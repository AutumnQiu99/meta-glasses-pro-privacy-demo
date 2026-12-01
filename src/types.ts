export const PolicyMode = {
  OPT_OUT: "OPT_OUT",
  OPT_IN: "OPT_IN",
  NO_PROMPT: "NO_PROMPT",
} as const;

export type PolicyMode = (typeof PolicyMode)[keyof typeof PolicyMode];

export type FaceBox = {
  x: number;
  y: number;
  w: number;
  h: number;
};

export type Bystander = {
  id: string;
  displayName: string;
  role: string;
  portrait: string;
  face: FaceBox;
  /** Relative face size used by the prominence threshold (0–1). */
  faceSize: number;
  canTriggerConsent: boolean;
  /** Always stay blurred/muted (incidental patients). */
  alwaysProtected: boolean;
};

export type StageConfig = {
  id: string;
  label: string;
  image: string;
  environment: string;
  gps: {
    label: string;
    coords: string;
    classification: string;
  };
  computerVision: string[];
  policy: PolicyMode;
  explanation: string;
  faceSizeThreshold: number;
  persistenceThresholdMs: number;
  bystanders: Bystander[];
  extras?: Array<{
    id: string;
    label: string;
    x: number;
    y: number;
    w: number;
    h: number;
  }>;
};

export type Scenario = {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  stages: StageConfig[];
};

export type ScenarioJourney = {
  id: string;
  name: string;
  description: string;
  scenarioIds: string[];
};

export type PrivacyDecision = {
  policy: PolicyMode;
  facesBlurred: boolean;
  audioMuted: boolean;
  explanation: string;
  identifiableCount: number;
};

export type PersonPrivacy = {
  faceBlurred: boolean;
  audioMuted: boolean;
  responded: boolean;
  explicit: boolean;
  summary: string;
};

export type ConsentAction =
  | "none"
  | "blur_face"
  | "mute_audio"
  | "protect_both"
  | "allow_face"
  | "allow_audio"
  | "allow_both"
  | "deny_both"
  | "unclear";
