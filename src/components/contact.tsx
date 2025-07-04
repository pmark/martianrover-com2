import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/contact-form";

export function Contact() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center space-y-4">
            <Badge variant="outline">Get in Touch</Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Contact Us for a Consultation</h2>
            <p className="text-muted-foreground md:text-xl/relaxed">
              Have a project in mind? Let's talk about how we can build something amazing together.
            </p>
        </div>
        <div className="mx-auto mt-12 max-w-xl">
            <ContactForm />
        </div>
      </div>
    </section>
  );
}
