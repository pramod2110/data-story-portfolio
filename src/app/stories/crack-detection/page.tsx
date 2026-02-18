"use client";

import { useState } from "react";
import Container from "@/components/container";
import { Scrollama, Step } from "react-scrollama";
import { motion } from "framer-motion";

const STEPS = [
  0, // Context & problem
  1, // Data & real-world noise
  2, // Model comparison
  3, // Hybrid model
  4, // Pixel matching (severity)
  5, // Impact / takeaway
];

export default function CrackDetectionStory() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="min-h-screen">
      <Container className="py-10">
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="text-3xl font-semibold tracking-tight"
        >
          Crack Detection Using Deep Learning
        </motion.h1>
        <p className="mt-2 max-w-3xl text-sm text-neutral-700">
          From raw industrial images to actionable maintenance insights.
        </p>
      </Container>

      <Container className="pb-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Narrative */}
          <div className="space-y-6">
            <Scrollama
              offset={0.6}
              onStepEnter={(args: { data: number }) => setActiveStep(args.data)}
            >
              <Step data={0}>
                <motion.section className="rounded-3xl border bg-white p-6 shadow-sm">
                  In industrial environments, surface cracks are early indicators of structural degradation.
                  Manual inspection is slow, inconsistent, and difficult to scale. Small cracks are often
                  missed, while severity assessments vary widely, leading to delayed maintenance decisions
                  and increased safety risk.
                </motion.section>
              </Step>

              <Step data={1}>
                <motion.section className="rounded-3xl border bg-white p-6 shadow-sm">
                  Real-world crack imagery contains significant noise: uneven lighting, textured backgrounds,
                  occlusions, and wide variation in crack morphology. Building a reliable preprocessing
                  pipeline was critical to ensure models learned robust features rather than surface artifacts.
                </motion.section>
              </Step>

              <Step data={2}>
                <motion.section className="rounded-3xl border bg-white p-6 shadow-sm">
                  Multiple transfer learning architectures were fine-tuned, including VGG16, ResNet50, and
                  Inception-ResNetV2. Rather than selecting a model purely based on headline accuracy, their
                  behavior was compared across failure cases and robustness to industrial noise.
                </motion.section>
              </Step>

              <Step data={3}>
                <motion.section className="rounded-3xl border bg-white p-6 shadow-sm">
                  Insights from baseline experiments informed the design of a custom hybrid architecture,
                  combining deep feature extraction with task-specific layers tuned for crack detection.
                  This improved performance on industrial imagery that differed significantly from the
                  datasets these networks were originally trained on.
                </motion.section>
              </Step>

              <Step data={4}>
                <motion.section className="rounded-3xl border bg-white p-6 shadow-sm">
                  Detection alone was not sufficient for deployment. A pixel matching algorithm was developed
                  to quantify crack density and spatial distribution, enabling classification into low, medium,
                  and high severity levels. This transformed raw pixel predictions into interpretable signals
                  that could directly inform maintenance prioritization.
                </motion.section>
              </Step>

              <Step data={5}>
                <motion.section className="rounded-3xl border bg-white p-6 shadow-sm">
                  The final system demonstrates how unstructured visual data can be converted into actionable
                  maintenance insights. Beyond model accuracy, the project emphasizes robustness, explainability,
                  and end-to-end system design for real-world deployment.
                </motion.section>
              </Step>
            </Scrollama>
          </div>

          {/* Sticky visual panel */}
          <div className="lg:sticky lg:top-8 lg:h-fit">
            <CrackStoryViz activeStep={activeStep} />
          </div>
        </div>
      </Container>
    </div>
  );
}

/** Placeholder visual component – we’ll wire real visuals next */
function CrackStoryViz({ activeStep }: { activeStep: number }) {
  return (
    <div className="rounded-3xl border bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-neutral-900">
        Visual state: {activeStep}
      </p>
      <p className="mt-2 text-sm text-neutral-600">
        This panel will change as you scroll:
        <br />0 → Problem context
        <br />1 → Sample crack images
        <br />2 → Model comparison chart
        <br />3 → Hybrid model performance
        <br />4 → Pixel matching severity visualization
        <br />5 → Severity distribution / impact summary
      </p>
    </div>
  );
}