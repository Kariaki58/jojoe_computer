export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Tell us the problem",
    description:
      "Call, message, or drop by with the device. Describe what's happening in your own words.",
  },
  {
    step: "02",
    title: "We diagnose it",
    description:
      "We check the hardware and software properly to find what is actually causing the issue.",
  },
  {
    step: "03",
    title: "We recommend the solution",
    description:
      "You get a clear explanation of the options and what each one involves before work starts.",
  },
  {
    step: "04",
    title: "We get you back up and running",
    description:
      "The work is carried out, tested, and handed back to you ready to use.",
  },
];
