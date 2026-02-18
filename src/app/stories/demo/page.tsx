"use client";

type StepEnterArgs = { data: number; direction?: string; entry?: IntersectionObserverEntry };

import { useMemo, useState } from "react";
import Container from "@/components/container";
import PlotClient from "@/components/plot-client";
import { Scrollama, Step } from "react-scrollama";
import { motion } from "framer-motion";

type Datum = { date: string; value: number; group: "A" | "B" };

function makeData(): Datum[] {
  // lightweight synthetic data (replace with your real exported JSON later)
  const out: Datum[] = [];
  const start = new Date("2024-01-01");
  for (let i = 0; i < 120; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const date = d.toISOString().slice(0, 10);

    const base = Math.sin(i / 8) * 1.2;
    const noise = (Math.random() - 0.5) * 0.5;

    // Group A has an early upward drift; Group B shifts later
    const a = base + noise + i * 0.005;
    const b = base + noise + (i > 70 ? (i - 70) * 0.03 : 0) - 0.6;

    out.push({ date, value: a, group: "A" });
    out.push({ date, value: b, group: "B" });
  }
  return out;
}

const STEPS = [
  {
    title: "Setup: two populations, one signal",
    body:
      "We start with two groups (A and B) measured over time. At first glance, the overall trend looks noisy—hard to trust.",
  },
  {
    title: "Step 1: show both groups",
    body:
      "Plotting A and B together reveals a shared seasonal pattern. But there might be different regimes hidden inside each group.",
  },
  {
    title: "Step 2: focus on Group A",
    body:
      "When isolating Group A, a gentle upward drift becomes clear. This could indicate adoption, learning effects, or improving outcomes.",
  },
  {
    title: "Step 3: focus on Group B",
    body:
      "Group B changes later with a sharper shift—classic regime change. This is where you’d investigate interventions, policy changes, or data drift.",
  },
] as const;

export default function DemoStory() {
  const data = useMemo(() => makeData(), []);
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
          Demo story: regime shifts (scrollytelling)
        </motion.h1>
        <p className="mt-2 max-w-3xl text-sm text-neutral-700">
          Scroll down. The narrative triggers chart updates on the right. Replace the synthetic data with
          your own project exports (CSV/JSON) later.
        </p>
      </Container>

      <Container className="pb-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Narrative column */}
          <div className="space-y-6">
            <div className="rounded-3xl border bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold tracking-tight">Quick skim</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-neutral-700">
                <li><span className="font-medium">Problem:</span> detect behavioral regime changes</li>
                <li><span className="font-medium">Approach:</span> segmentation + time-series inspection</li>
                <li><span className="font-medium">Outcome:</span> explainable “why it changed” narrative</li>
              </ul>
            </div>

            <Scrollama
              offset={0.6}
              onStepEnter={(args: StepEnterArgs) => setActiveStep(args.data)}
            >
              {STEPS.map((s, idx) => (
                <Step data={idx} key={idx}>
                  <motion.section
                    className={`rounded-3xl border bg-white p-6 shadow-sm ${
                      activeStep === idx ? "ring-2 ring-neutral-900/10" : ""
                    }`}
                    initial={{ opacity: 0.6 }}
                    animate={{ opacity: activeStep === idx ? 1 : 0.75 }}
                    transition={{ duration: 0.25 }}
                    style={{ minHeight: 180 }}
                  >
                    <p className="text-xs font-medium text-neutral-500">
                      {idx === 0 ? "INTRO" : `STEP ${idx}`}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-700">{s.body}</p>
                  </motion.section>
                </Step>
              ))}
            </Scrollama>

            <div className="rounded-3xl border bg-neutral-50 p-6">
              <h3 className="text-lg font-semibold tracking-tight">Make this yours</h3>
              <p className="mt-2 text-sm text-neutral-700">
                Swap the dataset, rename steps to your real project, and add links to GitHub + notebooks.
                Keep it short: 4–8 steps per story.
              </p>
            </div>
          </div>

          {/* Sticky viz column */}
          <div className="lg:sticky lg:top-8 lg:h-fit">
            <PlotClient data={data} activeStep={activeStep} />
            <div className="mt-4 rounded-3xl border bg-white p-5 text-sm text-neutral-700 shadow-sm">
              <p className="font-medium text-neutral-900">Tip</p>
              <p className="mt-2">
                For real projects: precompute outputs in Python (PCA/UMAP, metrics, aggregates),
                export to JSON, and keep the site fast.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}