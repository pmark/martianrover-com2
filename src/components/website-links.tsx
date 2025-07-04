import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const websites = [
  {
    name: "tr3k.com",
    description: "A platform for trekking enthusiasts and adventurers.",
    link: "https://tr3k.com",
  },
  {
    name: "micronudge.app",
    description: "An application designed for subtle behavioral changes.",
    link: "https://micronudge.app",
  },
  {
    name: "scamwise.info",
    description: "A resource for information and awareness about online scams.",
    link: "https://scamwise.info",
  },
];

export function WebsiteLinks() {
  return (
    <section id="websites" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <Badge variant="default" className="bg-accent text-accent-foreground text-sm">Our Projects</Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Our Web Portfolio</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Explore some of the web projects we have successfully launched.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-sm items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3 mt-12">
          {websites.map((site) => (
            <Card key={site.name} className="flex flex-col h-full">
              <CardHeader>
                <CardTitle className="font-headline">{site.name}</CardTitle>
                <CardDescription>{site.description}</CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto">
                <Button asChild variant="outline" className="w-full">
                  <Link href={site.link} target="_blank" prefetch={false}>
                    Visit Website
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
