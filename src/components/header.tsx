import Link from "next/link";
import Container from "./container";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <Container className="flex h-14 items-center justify-between">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          Pramod Kumar
        </Link>

        <nav className="flex items-center gap-5 text-sm text-neutral-700">
          <Link href="/stories" className="hover:text-neutral-900">
            Stories
          </Link>
          <Link href="/journey" className="hover:text-neutral-900">
            Journey
          </Link>
          <Link href="/education" className="hover:text-neutral-900">
            Education
          </Link>
        </nav>
      </Container>
    </header>
  );
}