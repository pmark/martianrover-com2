import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CodeXml, Smartphone, Globe } from "lucide-react";

const services = [
  {
    icon: <CodeXml className="h-10 w-10 text-accent" />,
    title: "Software Consultation",
    description: "Expert guidance to refine your ideas, plan your project, and choose the right technology stack for success.",
  },
  {
    icon: <Smartphone className="h-10 w-10 text-accent" />,
    title: "iOS Apps",
    description: "Crafting beautiful, high-performance, and user-friendly native iOS applications for iPhone and iPad.",
  },
  {
    icon: <Globe className="h-10 w-10 text-accent" />,
    title: "Websites",
    description: "Building responsive, modern, and scalable websites and web applications tailored to your business needs.",
  },
];

export function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <Badge variant="default" className="bg-accent text-accent-foreground text-sm">Our Expertise</Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">What We Do</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We provide a complete suite of services to bring your digital products to life, from initial concept to final launch.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-sm items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3 mt-12">
          {services.map((service) => (
            <Card key={service.title} className="text-center h-full flex flex-col items-center justify-start p-6 hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="items-center">
                <div className="p-4 bg-accent/10 rounded-full mb-4">
                    {service.icon}
                </div>
                <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
