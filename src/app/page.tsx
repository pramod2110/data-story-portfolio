import Hero from "@/components/hero";
import Container from "@/components/container";
import StoryCard from "@/components/story-card";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* 👇 Add this here */}
      <SkillsSection />

      <Container className="py-12">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Featured stories</h2>
            <p className="mt-2 max-w-2xl text-sm text-neutral-700">
              Scrollytelling case studies: narrative on the left, sticky visuals on the right.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <StoryCard
            title="Demo: Regime shifts in a synthetic signal"
            description="A miniature editorial-style analysis that reveals patterns step-by-step."
            href="/stories/demo"
            tag="Scrollytelling"
          />
          <StoryCard
            title="Template: Classification threshold story"
            description="A story framework you can reuse for model evaluation narratives."
            href="/stories"
            tag="Coming soon"
          />
        </div>

        <div className="mt-12 rounded-3xl border bg-neutral-50 p-6">
          <h3 className="text-lg font-semibold tracking-tight">What recruiters can skim</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-neutral-700">
            <li>Problem → approach → measurable impact (top of each story)</li>
            <li>Links to GitHub + notebook + dataset</li>
            <li>Clear stack: Python, SQL, AWS, ML, dashboards</li>
          </ul>
        </div>
      </Container>
      <StoryCard
  title="Crack Detection using Deep Learning"
  description="Industrial crack detection + severity (low/medium/high) using transfer learning and a pixel matching algorithm."
  href="/stories/crack-detection"
  tag="Computer Vision"
/>
    </>
  );
}

export function SkillsSection() {
  return (
    <Container className="py-12">
      <h2 className="text-2xl font-semibold tracking-tight">
        What I work with
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-neutral-700">
        Tools and technologies I’ve used across data engineering, analytics, and machine learning projects.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <h3 className="font-semibold">Data Engineering</h3>
          <ul className="mt-3 space-y-1 text-sm text-neutral-700">
            <li>Python · SQL</li>
            <li>PostgreSQL · MongoDB</li>
            <li>ETL pipelines · Data modeling</li>
            <li>REST APIs · Microservices (NestJS)</li>
            <li>Basic cloud & deployment workflows</li>
          </ul>
        </div>

        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <h3 className="font-semibold">Data Science & ML</h3>
          <ul className="mt-3 space-y-1 text-sm text-neutral-700">
            <li>Pandas · NumPy · scikit-learn</li>
            <li>Exploratory data analysis (EDA)</li>
            <li>Classification · Regression · Clustering</li>
            <li>Feature engineering · Model evaluation</li>
            <li>Applied ML for real-world problems</li>
          </ul>
        </div>

        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <h3 className="font-semibold">Analytics & Visualization</h3>
          <ul className="mt-3 space-y-1 text-sm text-neutral-700">
            <li>SQL analytics · Metrics design</li>
            <li>Power BI · Dashboarding</li>
            <li>Data storytelling & scrollytelling</li>
            <li>Observability & logging (Kibana)</li>
            <li>Communicating insights to stakeholders</li>
          </ul>
        </div>
      </div>
    </Container>
  );
}