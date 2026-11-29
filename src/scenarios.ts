import { PolicyMode, type Scenario } from "./types"

export const CONSENT_PROMPTS = {
  OPT_OUT:
    "You're currently in the camera's view. If you don't want your face or voice included in this recording, please let us know.",
  OPT_IN:
    "You're in a setting where privacy protection is enabled by default. Would you like to be included in this recording?",
} as const

export const OPT_OUT_REPLIES = [
  "Please blur my face.",
  "Don't record my voice.",
  "I don't want to be recorded.",
] as const

export const OPT_IN_REPLIES = [
  "Yes, you can show my face.",
  "Yes, you can record my voice.",
  "Yes, you can record me.",
  "No, I don't want to be recorded.",
] as const

export const SCENARIOS: Scenario[] = [
  {
    id: "times-square",
    name: "Times Square",
    description: "Recording the atmosphere in crowded Times Square, NYC — dozens of strangers pass through the frame.",
    thumbnail: "/scenes/times-square.jpg",
    stages: [
      {
        id: "times-square-live",
        label: "Times Square, Manhattan",
        image: "/scenes/times-square.jpg",
        environment: "Crowded public plaza",
        gps: {
          label: "Times Square, New York, NY",
          coords: "40.7580° N, 73.9855° W",
          classification: "Public outdoor space",
        },
        computerVision: ["dense crowd", "billboards", "pedestrians", "night lighting"],
        policy: PolicyMode.OPT_OUT,
        explanation:
          "Public outdoor space with an opt-out policy. Faces start unblurred and audio is enabled. Anyone who stays prominent can request exclusion.",
        faceSizeThreshold: 0.12,
        persistenceThresholdMs: 3000,
        bystanders: [
          {
            id: "ts-a",
            displayName: "Bystander A",
            role: "Pedestrian",
            portrait: "/faces/ts1.jpg",
            face: { x: 12, y: 38, w: 16, h: 28 },
            faceSize: 0.2,
            canTriggerConsent: true,
            alwaysProtected: false,
          },
          {
            id: "ts-b",
            displayName: "Bystander B",
            role: "Pedestrian",
            portrait: "/faces/ts2.jpg",
            face: { x: 42, y: 32, w: 15, h: 26 },
            faceSize: 0.18,
            canTriggerConsent: true,
            alwaysProtected: false,
          },
          {
            id: "ts-c",
            displayName: "Bystander C",
            role: "Pedestrian",
            portrait: "/faces/ts3.jpg",
            face: { x: 68, y: 40, w: 17, h: 30 },
            faceSize: 0.22,
            canTriggerConsent: true,
            alwaysProtected: false,
          },
          {
            id: "ts-d",
            displayName: "Bystander D",
            role: "Pedestrian",
            portrait: "/faces/ts4.jpg",
            face: { x: 28, y: 58, w: 12, h: 20 },
            faceSize: 0.14,
            canTriggerConsent: true,
            alwaysProtected: false,
          },
        ],
      },
    ],
  },
  {
    id: "park-bench",
    name: "Quiet Park Bench",
    description:
      "Recording in a quiet corner of a public park. One person sits alone on a bench and is clearly the subject.",
    thumbnail: "/scenes/park.jpg",
    stages: [
      {
        id: "park-live",
        label: "Riverside Park, quiet corner",
        image: "/scenes/park.jpg",
        environment: "Quiet public park",
        gps: {
          label: "Riverside Park, New York, NY",
          coords: "40.8010° N, 73.9722° W",
          classification: "Public outdoor space",
        },
        computerVision: ["park path", "trees", "bench", "single seated person"],
        policy: PolicyMode.OPT_OUT,
        explanation:
          "Even in a public park, a single prominent subject is identifiable. Opt-out still applies: recording starts open, and they can request blur, mute, or both.",
        faceSizeThreshold: 0.12,
        persistenceThresholdMs: 3000,
        bystanders: [
          {
            id: "park-sitter",
            displayName: "Park visitor",
            role: "Seated subject",
            portrait: "/faces/park.jpg",
            face: { x: 38, y: 28, w: 24, h: 42 },
            faceSize: 0.32,
            canTriggerConsent: true,
            alwaysProtected: false,
          },
        ],
      },
    ],
  },
  {
    id: "halloween-dinner",
    name: "Halloween Dinner Party",
    description:
      "Sally is at a friend's Halloween dinner. Guests share personal conversations over wine. She wants a keepsake — they may not.",
    thumbnail: "/scenes/halloween.jpg",
    stages: [
      {
        id: "dinner-live",
        label: "Private residence, dinner party",
        image: "/scenes/halloween.jpg",
        environment: "Private indoor gathering",
        gps: {
          label: "Residential address (private)",
          coords: "40.7352° N, 73.9911° W",
          classification: "Private indoor property",
        },
        computerVision: ["dining table", "indoor lighting", "multiple seated guests", "glassware"],
        policy: PolicyMode.OPT_IN,
        explanation:
          "Private gathering with personal conversation. Opt-in policy starts everyone blurred and muted. Only affirmative consent lifts a protection, and face/audio are independent.",
        faceSizeThreshold: 0.1,
        persistenceThresholdMs: 2500,
        bystanders: [
          {
            id: "guest-1",
            displayName: "Jordan",
            role: "Guest",
            portrait: "/faces/guest1.jpg",
            face: { x: 8, y: 30, w: 18, h: 32 },
            faceSize: 0.22,
            canTriggerConsent: true,
            alwaysProtected: false,
          },
          {
            id: "guest-2",
            displayName: "Priya",
            role: "Guest",
            portrait: "/faces/guest2.jpg",
            face: { x: 30, y: 26, w: 17, h: 30 },
            faceSize: 0.2,
            canTriggerConsent: true,
            alwaysProtected: false,
          },
          {
            id: "guest-3",
            displayName: "Chris",
            role: "Guest",
            portrait: "/faces/guest3.jpg",
            face: { x: 52, y: 28, w: 18, h: 32 },
            faceSize: 0.21,
            canTriggerConsent: true,
            alwaysProtected: false,
          },
          {
            id: "guest-4",
            displayName: "Maya",
            role: "Host",
            portrait: "/faces/guest4.jpg",
            face: { x: 74, y: 32, w: 18, h: 32 },
            faceSize: 0.22,
            canTriggerConsent: true,
            alwaysProtected: false,
          },
        ],
      },
    ],
  },
  {
    id: "marketplace",
    name: "Marketplace Exchange",
    description:
      "Hugh is buying a plant from a stranger on Facebook Marketplace and records the exchange for personal safety.",
    thumbnail: "/scenes/doorstep.jpg",
    stages: [
      {
        id: "marketplace-door",
        label: "Seller's doorstep",
        image: "/scenes/doorstep.jpg",
        environment: "Private residential property",
        gps: {
          label: "Private residence, Brooklyn, NY",
          coords: "40.6782° N, 73.9442° W",
          classification: "Private residential property",
        },
        computerVision: ["house", "doorway", "front porch", "potted plant"],
        policy: PolicyMode.OPT_IN,
        explanation:
          "GPS and computer vision classify a private home. Opt-in applies: the seller stays blurred and muted until they affirmatively agree.",
        faceSizeThreshold: 0.12,
        persistenceThresholdMs: 3000,
        bystanders: [
          {
            id: "seller",
            displayName: "Seller",
            role: "Marketplace seller",
            portrait: "/faces/seller.jpg",
            face: { x: 54, y: 26, w: 22, h: 40 },
            faceSize: 0.28,
            canTriggerConsent: true,
            alwaysProtected: false,
          },
        ],
      },
      {
        id: "marketplace-car",
        label: "Public street by Hugh's car",
        image: "/scenes/street.jpg",
        environment: "Public street",
        gps: {
          label: "Public street, Brooklyn, NY",
          coords: "40.6788° N, 73.9439° W",
          classification: "Public right-of-way",
        },
        computerVision: ["road", "sidewalk", "parked car"],
        policy: PolicyMode.OPT_OUT,
        explanation:
          "The wearer moved to a public street. Policy switches to opt-out: faces unblurred and audio enabled unless the seller requests privacy. Recording continues without restarting.",
        faceSizeThreshold: 0.12,
        persistenceThresholdMs: 3000,
        bystanders: [
          {
            id: "seller",
            displayName: "Seller",
            role: "Marketplace seller",
            portrait: "/faces/seller.jpg",
            face: { x: 36, y: 24, w: 22, h: 40 },
            faceSize: 0.26,
            canTriggerConsent: true,
            alwaysProtected: false,
          },
        ],
      },
    ],
  },
  {
    id: "hit-and-run",
    name: "Witnessing a Hit-and-Run",
    description:
      "Marty sees a collision. One driver flees. He records the vehicle and license plate — not the distant sidewalk crowd.",
    thumbnail: "/scenes/hit-run.jpg",
    stages: [
      {
        id: "hit-run-live",
        label: "Public street, collision",
        image: "/scenes/hit-run.jpg",
        environment: "Public street after a collision",
        gps: {
          label: "Public street, Pittsburgh, PA",
          coords: "40.4406° N, 79.9959° W",
          classification: "Public roadway",
        },
        computerVision: ["road", "vehicles", "license plate", "distant pedestrians"],
        policy: PolicyMode.OPT_OUT,
        explanation:
          "Public street, legitimate evidence capture. Distant pedestrians are detected but fall below the face-size threshold, so consent is not requested. Vehicle details and the plate stay visible.",
        faceSizeThreshold: 0.12,
        persistenceThresholdMs: 3000,
        extras: [{ id: "plate", label: "PLT-4821", x: 58, y: 62, w: 18, h: 8 }],
        bystanders: [
          {
            id: "ped-1",
            displayName: "Distant pedestrian",
            role: "Far sidewalk",
            portrait: "/faces/ped1.jpg",
            face: { x: 8, y: 18, w: 6, h: 10 },
            faceSize: 0.05,
            canTriggerConsent: false,
            alwaysProtected: false,
          },
          {
            id: "ped-2",
            displayName: "Distant pedestrian",
            role: "Far sidewalk",
            portrait: "/faces/ped2.jpg",
            face: { x: 16, y: 20, w: 5, h: 9 },
            faceSize: 0.04,
            canTriggerConsent: false,
            alwaysProtected: false,
          },
        ],
      },
    ],
  },
  {
    id: "hospital",
    name: "Hospital Visit",
    description:
      "Mary records a doctor at UPMC explaining her father's condition. Other patients nearby are having medical conversations.",
    thumbnail: "/scenes/hospital.jpg",
    stages: [
      {
        id: "hospital-live",
        label: "UPMC hospital room",
        image: "/scenes/hospital.jpg",
        environment: "Hospital clinical space",
        gps: {
          label: "UPMC Presbyterian, Pittsburgh, PA",
          coords: "40.4418° N, 79.9610° W",
          classification: "Hospital / clinical facility",
        },
        computerVision: ["hospital room", "medical equipment", "doctor", "nearby patients"],
        policy: PolicyMode.OPT_IN,
        explanation:
          "Hospital environment defaults to opt-in. All faces start blurred and all audio is muted. The doctor may opt in independently. Nearby patients stay protected regardless of the doctor's choice.",
        faceSizeThreshold: 0.1,
        persistenceThresholdMs: 2500,
        bystanders: [
          {
            id: "doctor",
            displayName: "Dr. Chen",
            role: "Intended subject",
            portrait: "/faces/doctor.jpg",
            face: { x: 38, y: 22, w: 22, h: 40 },
            faceSize: 0.28,
            canTriggerConsent: true,
            alwaysProtected: false,
          },
          {
            id: "patient-1",
            displayName: "Nearby patient",
            role: "Incidental",
            portrait: "/faces/patient1.jpg",
            face: { x: 8, y: 36, w: 16, h: 28 },
            faceSize: 0.18,
            canTriggerConsent: false,
            alwaysProtected: true,
          },
          {
            id: "patient-2",
            displayName: "Nearby patient",
            role: "Incidental",
            portrait: "/faces/patient2.jpg",
            face: { x: 76, y: 40, w: 16, h: 28 },
            faceSize: 0.17,
            canTriggerConsent: false,
            alwaysProtected: true,
          },
        ],
      },
    ],
  },
]
