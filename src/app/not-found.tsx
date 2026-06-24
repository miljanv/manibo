import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="mb-2 text-sm font-medium uppercase tracking-widest text-bronze">
        404
      </p>
      <h1 className="font-serif text-4xl text-charcoal dark:text-cream md:text-5xl">
        Stranica nije pronađena
      </h1>
      <p className="mt-4 max-w-md text-charcoal/60 dark:text-cream/60">
        Stranica koju tražite ne postoji ili je premeštena.
      </p>
      <div className="mt-8 flex gap-4">
        <Button asChild>
          <Link href="/">Početna</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/portfolio">Portfolio</Link>
        </Button>
      </div>
    </div>
  );
}
