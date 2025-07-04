import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { AppShowcase } from "@/components/app-showcase";
import { WebsiteLinks } from "@/components/website-links";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <AppShowcase />
        <WebsiteLinks />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
