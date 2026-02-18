import Container from "@/components/container";

export default function JourneyPage() {
  return (
    <Container className="py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Journey</h1>
      <p className="mt-2 max-w-2xl text-sm text-neutral-700">
        A brief timeline of where I’ve worked and what I focused on.  
        Selected deep dives are presented as stories elsewhere on this site.
      </p>

      <div className="mt-10 space-y-10">
        {/* Accenture */}
        <section className="rounded-3xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold tracking-tight">Accenture</h2>
          <p className="mt-1 text-sm text-neutral-600">
            Advanced Application Engineering Analyst · Oct 2022 – Nov 2023 · Chennai, India
          </p>

          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-neutral-700">
            <li>
              Built and enhanced REST APIs for a banking platform using NestJS,
              improving data processing throughput by 30% and contributing to a
              10% overall system performance gain.
            </li>
            <li>
              Implemented real-time API logging and monitoring with Kibana,
              reducing incident response time by 22%.
            </li>
            <li>
              Designed data storage across MongoDB and PostgreSQL within
              microservices, improving retrieval efficiency by 20% and reducing
              data redundancy.
            </li>
          </ul>

          <p className="mt-4 text-sm text-neutral-600">
            Related stories: coming soon
          </p>
        </section>

        {/* NLC */}
        <section className="rounded-3xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold tracking-tight">
            Neyveli Lignite Corporation (NLC India)
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            Computer Vision Research Intern · Feb 2022 – May 2022 · Neyveli, India
          </p>

          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-neutral-700">
            <li>
              Built an automated aerial inspection framework using UAV imagery
              and ML models to reduce safety incidents caused by manual
              inspection.
            </li>
            <li>
              Analyzed 8 years of historical incident and near-miss data to
              identify root causes and risk patterns.
            </li>
            <li>
              Reduced inspection personnel costs by 15% and improved model
              accuracy by 11% through better training data curation.
            </li>
            <li>
              Built Power BI dashboards to communicate operational risks and
              drainage improvement recommendations to management.
            </li>
          </ul>

          <p className="mt-4 text-sm text-neutral-600">
            Related stories: coming soon
          </p>
        </section>
      </div>
    </Container>
  );
}