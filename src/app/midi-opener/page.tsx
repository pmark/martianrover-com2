import type { Metadata } from "next";
import Link from "next/link";
import { MartianRoverIcon } from "@/components/icons";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";

const SUPPORT_EMAIL = "mark@martianrover.com";
const APP_STORE_URL = "https://apps.apple.com/app/id1029373282";

export const metadata: Metadata = {
  title: "MIDI Opener | MartianRover",
  description: "Free, ad-free MIDI player for practice on iPhone and iPad.",
};

export default function MidiOpenerSupport() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <header className="px-4 lg:px-6 h-16 flex items-center w-full border-b border-border/40">
        <div className="container flex items-center">
          <Link href="/" className="flex items-center" prefetch={false}>
            <MartianRoverIcon className="h-6 w-6 text-primary" />
            <span className="ml-2 text-lg font-bold font-headline">MartianRover</span>
          </Link>
        </div>
      </header>
      <main className="flex-1">
        <section className="container max-w-2xl py-16 md:py-24 space-y-8">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight font-headline">MIDI Opener</h1>
            <p className="text-lg text-muted-foreground">
              Free, ad-free MIDI player for practice on iPhone and iPad.
            </p>
          </div>
          <Button asChild size="lg">
            <a href={APP_STORE_URL}>Download on the App Store</a>
          </Button>
          <div className="space-y-2 border-t pt-8">
            <h2 className="text-2xl font-semibold font-headline">Support</h2>
            <p>
              Questions, feedback or problems? Email{" "}
              <a className="text-primary underline underline-offset-4" href={`mailto:${SUPPORT_EMAIL}`}>
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
            <p>
              <a
                className="text-primary underline underline-offset-4"
                href="/midi-opener/privacy_policy.html"
              >
                Privacy Policy
              </a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
