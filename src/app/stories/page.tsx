import Container from "@/components/container";
import StoryCard from "@/components/story-card";

export default function StoriesIndex() {
  return (
    <Container className="py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Stories</h1>
      <p className="mt-2 text-sm text-neutral-700">
        Scrollytelling analyses that show how I think—not just final charts.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <StoryCard
          title="Demo: Regime shifts in a synthetic signal"
          description="Sticky chart updates by scroll steps (Scrollama + Observable Plot)."
          href="/stories/demo"
          tag="Demo"
        />
        <StoryCard
          title="Crack Detection using Deep Learning"
          description="From noisy industrial images to crack severity using transfer learning and pixel matching."
          href="/stories/crack-detection"
          tag="Published"
        />
      </div>
    </Container>
  );
}
