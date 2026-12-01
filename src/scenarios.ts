import { PolicyMode, type Scenario, type ScenarioJourney } from "./types";

export const CONSENT_PROMPTS = {
  OPT_OUT:
    "You're currently in the camera's view. If you don't want your face or voice included in this recording, please let us know.",
  OPT_IN:
    "You're in a setting where privacy protection is enabled by default. Would you like to be included in this recording?",
} as const;

export const OPT_OUT_REPLIES = [
  "Please blur my face.",
  "Don't record my voice.",
  "I don't want to be recorded.",
] as const;

export const OPT_IN_REPLIES = [
  "Yes, you can show my face.",
  "Yes, you can record my voice.",
  "Yes, you can record me.",
  "No, I don't want to be recorded.",
] as const;

export const SCENARIO_JOURNEYS: ScenarioJourney[] = [
  {
    id: "alex-city-day",
    name: "Alex's day in New York",
    description:
      "Alex films the energy of Times Square, picks up a plant from a seller in Brooklyn, then walks through Riverside Park after dark.",
    scenarioIds: ["times-square", "marketplace", "park-bench"],
  },
  {
    id: "alex-evening",
    name: "Alex's Halloween night and next morning",
    description:
      "After a Halloween party, Alex witnesses a hit-and-run on his way home. The next morning, he visits his father at UPMC after a sudden collapse.",
    scenarioIds: ["halloween-dinner", "hit-and-run", "hospital"],
  },
];

export const SCENARIOS: Scenario[] = [
  {
    id: "times-square",
    name: "Times Square",
    description:
      "Alex begins his day in Times Square, using his Meta glasses to capture the city's energy as he moves through the crowd.",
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
        computerVision: ["dense crowd", "billboards", "pedestrians"],
        policy: PolicyMode.OPT_OUT,
        explanation:
          "Simulated GPS and computer vision identify Times Square as a public outdoor space, so opt-out is the default. Faces start unblurred and audio enabled. If someone stays prominent in the glasses' field of view for 3 seconds, they will be prompted and can request that their face be blurred, their voice muted, or both.",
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
        ],
      },
    ],
  },
  {
    id: "park-bench",
    name: "Quiet Park Bench",
    description:
      "After dark, Alex walks through a quiet stretch of Riverside Park and notices a woman sitting alone with headphones. He tries to start a conversation while recording, but she is not interested. As a creator who shares dating advice, Alex considers posting the clip, then questions whether the story can be told without exposing someone who did not choose to be part of his content.",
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
          "GPS and computer vision identify a public park and one clearly visible person, so opt-out is the default. Their face starts unblurred and audio enabled. If they remain prominent in the glasses' field of view for 3 seconds, they will be prompted and can request that their face be blurred, their voice muted, or both.",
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
      "Alex goes to a friend's Halloween party. Over wine, he and his friends fall into a warm conversation that makes him sentimental. He decides to record a video on his Meta glasses as a keepsake to look back on later.",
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
        computerVision: [
          "dining table",
          "indoor lighting",
          "multiple seated guests",
          "glassware",
        ],
        policy: PolicyMode.OPT_IN,
        explanation:
          "GPS and computer vision indicate a private home and a small indoor gathering, so opt-in privacy applies. Each guest's face starts blurred and their audio muted. After a guest remains prominent for 2.5 seconds, they can choose separately whether to make their face visible, their voice audible, or both.",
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
      "Alex meets a Marketplace seller at their Brooklyn home to pick up a plant. He wants a record of the exchange for personal safety, then walks back to his car parked on the street.",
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
          "GPS places Alex at a private residence, and computer vision detects a house, doorway, and porch, so opt-in policy applies. The seller's face stays blurred and their audio muted unless they explicitly agree to include their face, voice, or both.",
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
        label: "Public street by Alex's car",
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
          "GPS and computer vision identify a public street, so the privacy default changes to opt-out and recording continues. The seller's face is unblurred and their voice is audible by default, unless they already made an explicit choice at the doorstep. If they remain prominent in view for 3 seconds, they receive a prompt to request face blur, audio mute, or both.",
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
      "On his way home from the Halloween party, Alex witnesses a collision and sees one of the cars drive off. He records the vehicle and license plate to document what happened.",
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
        computerVision: [
          "road",
          "vehicles",
          "license plate",
          "distant pedestrians",
        ],
        policy: PolicyMode.OPT_OUT,
        explanation:
          "GPS and computer vision identify a public roadway and detect a collision, vehicles, and a license plate. The configured public-space default is opt-out, with faces unblurred and audio enabled. The pedestrians are too distant to meet the face-size threshold, so no consent prompt is triggered. Face privacy processing does not cover the vehicle or license plate, which remain visible.",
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
      "The next morning, Alex visits his father at UPMC after he suddenly collapsed. The doctor shares unfamiliar, overwhelming information, so Alex wants to record the explanation and review it later. Other patients nearby are having audible conversations with their doctors.",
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
        computerVision: [
          "hospital room",
          "medical equipment",
          "doctor",
          "nearby patients",
        ],
        policy: PolicyMode.OPT_IN,
        explanation:
          "GPS and computer vision identify a hospital room with medical equipment and nearby patients, so opt-in privacy applies. Everyone's face starts blurred and audio muted. The doctor can separately agree to make their face visible, their voice audible, or both; nearby patients remain blurred and muted regardless.",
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
];
