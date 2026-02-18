"use client";

import { useEffect, useMemo, useRef } from "react";
import * as Plot from "@observablehq/plot";

type Datum = { date: string; value: number; group: "A" | "B" };

export default function PlotClient({
  data,
  activeStep,
}: {
  data: Datum[];
  activeStep: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const config = useMemo(() => {
    // Step-driven “story logic”
    const showGroup: "A" | "B" | "ALL" =
      activeStep <= 1 ? "ALL" : activeStep === 2 ? "A" : "B";

    const filtered =
      showGroup === "ALL" ? data : data.filter((d) => d.group === showGroup);

    const highlightGroup: "A" | "B" | null =
      activeStep === 2 ? "A" : activeStep === 3 ? "B" : null;

    return { filtered, highlightGroup };
  }, [data, activeStep]);

  useEffect(() => {
    if (!ref.current) return;

    ref.current.innerHTML = "";

    const marks: Plot.Markish[] = [
      Plot.ruleY([0]),
      Plot.line(config.filtered, {
        x: "date",
        y: "value",
        stroke: "group",
        strokeWidth: 2,
        curve: "monotone-x",
      }),
    ];

    // Optional annotation-like emphasis (kept simple)
    if (config.highlightGroup) {
      const g = config.highlightGroup;
      marks.push(
        Plot.dot(
          config.filtered.filter((d) => d.group === g),
          { x: "date", y: "value", stroke: "group", r: 2.5 }
        )
      );
    }

    const plot = Plot.plot({
      height: 420,
      marginLeft: 48,
      marginBottom: 40,
      x: { label: null, tickRotate: 0 },
      y: { label: "Signal", grid: true },
      color: { legend: true },
      marks,
    });

    ref.current.append(plot);

    return () => plot.remove();
  }, [config]);

  return (
    <div className="rounded-3xl border bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4 px-2 pb-2">
        <div>
          <p className="text-sm font-medium">Live chart</p>
          <p className="text-xs text-neutral-600">
            Updates as you scroll (step: {activeStep})
          </p>
        </div>
      </div>
      <div ref={ref} />
    </div>
  );
}