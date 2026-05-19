export type Module = {
  id: "cpr" | "choking" | "burns" | "fracture" | "response";
  name: string;
  tagline: string;
  color: "emergency" | "warning" | "primary" | "success";
  steps: { title: string; detail: string }[];
};

export const modules: Module[] = [
  {
    id: "cpr",
    name: "CPR",
    tagline: "Cardiac arrest · No pulse",
    color: "emergency",
    steps: [
      { title: "Check responsiveness", detail: "Tap shoulders firmly. Shout: 'Are you OK?'" },
      { title: "Call 108", detail: "Ask a bystander to call emergency services immediately." },
      { title: "Position hands", detail: "Heel of palm on lower half of breastbone, other hand on top." },
      { title: "Compress 5-6 cm deep", detail: "Push hard at 100-120 BPM. Allow full chest recoil." },
      { title: "Continue until help arrives", detail: "30 compressions, 2 rescue breaths if trained." },
    ],
  },
  {
    id: "choking",
    name: "Choking",
    tagline: "Airway obstruction",
    color: "warning",
    steps: [
      { title: "Confirm choking", detail: "Universal sign: hands at throat. Cannot speak or cough." },
      { title: "5 back blows", detail: "Lean victim forward. Strike between shoulder blades with heel of hand." },
      { title: "5 abdominal thrusts", detail: "Stand behind. Fist above navel. Quick inward & upward thrusts." },
      { title: "Repeat alternately", detail: "Continue 5 back blows + 5 thrusts until object dislodges." },
      { title: "Begin CPR if unconscious", detail: "Lower carefully. Start chest compressions. Call 108." },
    ],
  },
  {
    id: "burns",
    name: "Burns",
    tagline: "Thermal · Chemical",
    color: "warning",
    steps: [
      { title: "Stop the burning", detail: "Remove from heat source. Do NOT remove stuck clothing." },
      { title: "Cool with water", detail: "Run cool (not cold) water over burn for 20 minutes." },
      { title: "Cover loosely", detail: "Use clean non-stick cloth or sterile gauze. No cotton wool." },
      { title: "Avoid home remedies", detail: "No butter, oil, ice, or toothpaste — they worsen burns." },
      { title: "Seek care if severe", detail: "Larger than palm, on face, joints, or genitals → hospital." },
    ],
  },
  {
    id: "fracture",
    name: "Fracture",
    tagline: "Broken bone support",
    color: "primary",
    steps: [
      { title: "Do not move limb", detail: "Avoid realigning. Keep the patient as still as possible." },
      { title: "Immobilize", detail: "Splint with rigid material. Pad both sides of injury." },
      { title: "Apply cold pack", detail: "Wrap ice in cloth. Apply 15-20 min to reduce swelling." },
      { title: "Watch for shock", detail: "Pale, clammy, fast breathing → lay flat, raise legs, cover." },
      { title: "Transport safely", detail: "Splinted limb supported. Get to nearest hospital." },
    ],
  },
  {
    id: "response",
    name: "Emergency Response",
    tagline: "General critical care",
    color: "success",
    steps: [
      { title: "Ensure scene safety", detail: "Check for traffic, fire, electricity, water hazards." },
      { title: "Check ABC", detail: "Airway open? Breathing? Circulation/pulse present?" },
      { title: "Call 108", detail: "State location, nature of emergency, number of victims." },
      { title: "Recovery position", detail: "Unconscious + breathing → roll on side, head tilted back." },
      { title: "Stay with patient", detail: "Reassure. Monitor breathing. Wait for paramedics." },
    ],
  },
];
