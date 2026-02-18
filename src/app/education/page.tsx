import Container from "@/components/container";

export default function EducationPage() {
  return (
    <Container className="py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Education</h1>
      <p className="mt-2 max-w-2xl text-sm text-neutral-700">
        Academic background and core coursework that shaped my approach to data science and engineering.
      </p>

      <div className="mt-10 space-y-10">
        {/* UMD */}
        <section className="rounded-3xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold tracking-tight">
            University of Maryland, College Park
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            Master of Science in Data Science · Aug 2024 – Present · College Park, MD
          </p>

          <p className="mt-4 text-sm text-neutral-700">
            Relevant coursework:
          </p>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-neutral-700">
            <li>Statistics and Probability</li>
            <li>Machine Learning</li>
            <li>Data Visualization</li>
            <li>Database Management</li>
          </ul>
        </section>

        {/* VIT */}
        <section className="rounded-3xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold tracking-tight">
            Vellore Institute of Technology
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            Bachelor of Technology in Electronics · Aug 2018 – May 2022 · Chennai, India
          </p>
        </section>
      </div>
    </Container>
  );
}