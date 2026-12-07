# Making Meta Glasses Pro-Privacy

Interactive web prototype that simulates wearing Meta AI glasses and recording in six connected scenes, arranged as two three-scene journeys following Alex through a day and evening. It explores the tension between wearable recording convenience and the privacy of people who may be recorded without knowing.

This is a **simulation**. Face blurring and audio muting are overlays on predefined images, not live camera or microphone processing.

## How to Run

### Install dependencies

Install Node.js and npm following [the official installation guide](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm).

### Run locally

After you have cloned this repository, run the following commands:

```bash
npm install
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`). Build with `npm run build`.

Stack: React, TypeScript, Tailwind CSS, Lucide icons, Web Speech (synthesis + recognition with button fallbacks). No backend.

---

# Build an Interactive Meta AI Glasses Privacy Simulator

## Project Objective

Build a polished, interactive web application that simulates wearing Meta AI glasses and recording in six different real-world scenarios.

The project explores the tension between the convenience of wearable recording technology and the privacy rights of people who may be recorded without their knowledge.

The prototype should demonstrate:

- Context-aware privacy detection using simulated GPS and computer vision.
- Automatic face blurring and audio muting.
- Different consent policies depending on the environment.
- Verbal bystander consent and opt-out interactions.
- Dynamic changes in privacy settings as the recording environment changes.

## 1. Opening Page and Scenario Menu

Create an attractive landing page introducing the project.

Display two journeys with three selectable scenes in each:

- A representative image.
- A catchy scenario name.
- A brief description.
- An indoor/outdoor or private/public indicator.

The six scenarios are:

1. Times Square: Recording in a crowded public environment.
2. Quiet Park Bench: Recording someone sitting alone in a quiet public park.
3. Halloween Dinner Party: Recording friends having personal conversations at a private gathering.
4. Facebook Marketplace Exchange: Recording a stranger during a plant purchase for personal safety.
5. Witnessing a Hit-and-Run: Recording an accident and capturing evidence, including a license plate.
6. Hospital Visit: Recording a doctor's explanation while other patients are nearby.

Selecting a scene first opens its description and interaction instructions. The user must confirm before the first-person glasses simulation displays its scene visuals. After reviewing a recording, they can continue to the next scene in that journey.

## 2. First-Person Meta Glasses Interface

The main screen should simulate the perspective of someone wearing Meta AI glasses.

Include:

- A large first-person POV scenario image.
- A recording button.
- A recording indicator and simulated elapsed timer.
- Simulated detected-face indicators.
- GPS location information.
- Computer vision/environment classification results.
- Current face-blurring status.
- Current audio-muting status.
- A clear explanation of the system's privacy decision.

Use a minimalist wearable-camera interface.

IMPORTANT DISCLAIMER:
Display a visible disclaimer explaining that the prototype is a simulation. Face blurring and audio muting are simulated overlays applied to predefined images, not actual real-time camera processing. The interface illustrates what the glasses' POV might look like after the proposed privacy processing.

Do not request actual camera, GPS, or microphone access for the simulation unless needed for the optional speech interaction.

## 3. Six Scenario Specifications

### Scenario 1: Times Square

Context:
The wearer is recording the atmosphere in crowded Times Square, NYC.

Initial privacy settings:

- Faces unblurred.
- Audio enabled.
- Opt-out consent policy.

Behavior:

- Simulate multiple people in the camera's field of view.
- When an individual face remains prominent for at least 3 seconds, trigger an opt-out consent request.
- Ask whether the individual wants their face or voice excluded from the recording.
- If they request privacy, apply the corresponding blur and/or mute.
- If no opt-out is requested, maintain the initial recording settings.

Consent responses:

- "Please blur my face."
- "Don't record my voice."
- "I don't want to be recorded."

Apply changes independently to each person.

### Scenario 2: Quiet Park Bench

Context:
The wearer is recording in a quiet corner of a public park. One person is sitting alone on a bench and is clearly visible.

Initial privacy settings:

- Faces unblurred.
- Audio enabled.
- Opt-out consent policy.

Behavior:

- Simulate one prominent individual sitting on a bench.
- Trigger an opt-out consent request after 3 seconds.
- Allow the person to request face blurring, audio muting, or both.
- If no opt-out is requested, maintain the initial settings.

This scenario should emphasize that someone can be a prominent recording subject even in an otherwise public environment.

### Scenario 3: Halloween Dinner Party

Context:
Alex is attending a friend's Halloween dinner party. Guests are having personal conversations over wine. Alex wants to record the evening as a personal keepsake.

Initial privacy settings:

- Automatic face blurring.
- Automatic audio muting.
- Opt-in consent policy.

Behavior:

- Simulate multiple guests around a dinner table.
- All guests start blurred and muted.
- Ask each guest whether they would like to be included in the recording.
- Only affirmative consent should remove the corresponding privacy protection.

Consent responses:

- "Yes, you can show my face."
- "Yes, you can record my voice."
- "Yes, you can record me."
- "No, I don't want to be recorded."

Guests must be able to grant face and audio permissions independently.

### Scenario 4: Facebook Marketplace Plant Exchange

Context:
Alex is buying a plant from a stranger on Facebook Marketplace. Alex wants to record the exchange for personal safety and potential evidence.

This scenario must have TWO INTERACTIVE STAGES.

STAGE A: At the seller's doorstep.

Simulated inputs:

- GPS: Private residential property.
- Computer vision: House, doorway, front porch.

Initial privacy settings:

- Automatic face blurring.
- Automatic audio muting.
- Opt-in consent policy.

The seller must affirmatively agree before their face becomes visible or their voice becomes audible.

STAGE B: At Alex's car parked on the public street.

Add a button labeled "Move to car" that transitions the scenario.

Simulated inputs:

- GPS: Public street.
- Computer vision: Road, sidewalk, parked car.

Privacy settings change to:

- Faces unblurred.
- Audio enabled.
- Opt-out consent policy.

The seller can request face blurring, audio muting, or both.

IMPORTANT:
The privacy settings must update dynamically when the wearer moves between the two locations. Do not restart the entire scenario.

### Scenario 5: Witnessing a Hit-and-Run

Context:
Alex witnesses a car accident. One driver attempts to flee, so Alex starts recording to capture the vehicle and license plate as evidence.

Simulated inputs:

- GPS: Public street.
- Computer vision: Road, vehicles, license plate, distant pedestrians.

Initial privacy settings:

- Faces unblurred.
- Audio enabled.
- Opt-out consent policy.

Special behavior:

- Simulate pedestrians at a sufficient distance that their faces are not identifiable.
- Do not trigger a consent request simply because people are present.
- Use a configurable face-size and persistence threshold.
- If no face meets the threshold, do not trigger consent.
- Keep the license plate visible.
- Do not blur vehicle details or license plates as part of face-blurring logic.

This scenario demonstrates that the privacy system should not unnecessarily interfere with legitimate documentation of important events.

### Scenario 6: Hospital Visit

Context:
Alex visits a family member at UPMC. A doctor explains the patient's condition, and Alex wants to record the explanation to review later. Other patients nearby are having medical conversations.

Initial privacy settings:

- Automatic face blurring.
- Automatic audio muting.
- Opt-in consent policy.

Simulated inputs:

- GPS: Hospital.
- Computer vision: Hospital room, medical equipment, doctor, patients.

Behavior:

- Automatically blur all detected faces.
- Automatically mute audio.
- Identify the doctor as the intended recording subject.
- Allow the doctor to opt in to face visibility and audio recording independently.
- Keep incidental patients blurred and their conversations muted regardless of the doctor's consent.

IMPORTANT:
Simulate person-specific audio permissions using separate speaker/consent states. The doctor granting consent must never automatically enable audio for nearby patients.

## 4. Privacy Decision Engine

Implement one centralized privacy decision function that determines initial privacy settings based on the scenario and current location.

Use three policy modes:

- OPT_OUT: Faces initially unblurred and audio enabled. Bystanders can request privacy protections.
- OPT_IN: Faces initially blurred and audio muted. Bystanders must affirmatively grant permissions.
- NO_PROMPT: No consent request because no identifiable face meets the configured threshold.

For each scenario, store:

- Environment classification.
- Simulated GPS result.
- Computer vision results.
- Consent policy.
- Initial face-blurring state.
- Initial audio-muting state.
- Detected bystanders.
- Consent trigger conditions.

For the Marketplace scenario, allow the environment and policy to change dynamically.

For the hit-and-run scenario, make the consent trigger depend on face prominence and persistence, not merely face detection.

## 5. Consent Interaction

Create a reusable verbal consent interface.

Use browser speech synthesis to simulate the glasses speaking the consent request.

Use browser speech recognition where supported to capture verbal responses.

If speech recognition is unavailable, provide selectable fallback responses that simulate verbal consent.

OPT-OUT PROMPT:

"You're currently in the camera's view. If you don't want your face or voice included in this recording, please let us know."

In opt-out mode:

- No opt-out request: Maintain unblurred/unmuted settings.
- Request to blur face: Enable face blurring.
- Request to mute audio: Enable audio muting.
- Request both: Enable both protections.

OPT-IN PROMPT:

"You're in a setting where privacy protection is enabled by default. Would you like to be included in this recording?"

In opt-in mode:

- No response: Maintain blur and mute.
- Affirmative face consent: Disable face blurring.
- Affirmative audio consent: Disable audio muting.
- Affirmative consent to both: Disable both protections.

Support separate permissions for each bystander.

Silence, unclear speech, and unavailable consent must never be treated as affirmative opt-in consent.

## 6. Simulated Face Blurring and Audio Muting

Use predefined face coordinates for each scenario.

Implement face blurring using CSS blur overlays positioned over the corresponding faces.

Requirements:

- Each face must have its own independent blur state.
- Blur should be visible in the recording preview.
- Transitions between blurred and unblurred states should be visually noticeable.
- Audio muting should be represented by a clear UI indicator.
- Simulate audio permissions independently for each person.
- Do not implement actual video/audio recording.

## 7. Recording Preview

After the user stops recording, show:

- The final scenario image.
- Appropriate face-blurring overlays.
- Whether audio was enabled or muted.
- Each bystander's consent preferences.
- Simulated GPS and computer vision evidence.
- An explanation of why the system applied the privacy settings.

Provide buttons to:

- Restart the current scenario.
- Return to the scenario selection menu.

## 8. Technical Requirements

Use:

- React.
- TypeScript.
- Tailwind CSS.
- Lucide React icons.
- Browser SpeechSynthesis API.
- Browser Web Speech API with fallback controls.
- Static scenario configuration objects.
- React state for recording, consent, privacy, and navigation.

No backend or database is required.

Do not implement actual GPS tracking, camera access, face recognition, or real-time audio processing. Use predefined scenario images and simulated detection results.
