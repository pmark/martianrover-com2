import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, AppStore } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";

const apps = [
  {
    name: "MIDI Opener",
    description: "The simplest way to open and play MIDI files on your iOS device. A must-have for musicians on the go.",
    icon: "/midi-opener-icon.png",
    storeLink: "https://apps.apple.com/us/app/midi-opener/id123456789",
    screenshots: [
      { src: "https://placehold.co/1200x800.png", alt: "MIDI Opener main screen", hint: "app interface" },
      { src: "https://placehold.co/1200x800.png", alt: "MIDI Opener settings", hint: "mobile ui" },
      { src: "https://placehold.co/1200x800.png", alt: "MIDI Opener file browser", hint: "music app" },
    ],
  },
  {
    name: "Choreoloop",
    description: "Create and organize dance choreography with looping video segments. Perfect for dancers and choreographers.",
    icon: "/choreoloop-icon.png",
    storeLink: "https://apps.apple.com/us/app/choreoloop/id987654321",
    screenshots: [
      { src: "https://placehold.co/1200x800.png", alt: "Choreoloop project view", hint: "dance app" },
      { src: "https://placehold.co/1200x800.png", alt: "Choreoloop video editor", hint: "video editing" },
      { src: "https://placehold.co/1200x800.png", alt: "Choreoloop sharing options", hint: "mobile interface" },
    ],
  },
];

export function AppShowcase() {
  return (
    <section id="apps" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <Badge variant="outline" className="text-sm">iOS Apps</Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Our Mobile Applications</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We create beautiful, intuitive, and powerful iOS applications that solve real-world problems.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:gap-12 lg:max-w-none lg:grid-cols-2 mt-12">
          {apps.map((app) => (
            <Card key={app.name} className="h-full flex flex-col">
              <CardHeader className="flex-row items-center gap-4">
                <Image src="https://placehold.co/64x64.png" alt={`${app.name} icon`} data-ai-hint="app icon" width={64} height={64} className="rounded-lg" />
                <div className="grid gap-1">
                  <CardTitle className="font-headline">{app.name}</CardTitle>
                  <CardDescription>{app.description}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <Carousel className="w-full max-w-full">
                  <CarouselContent>
                    {app.screenshots.map((screenshot) => (
                      <CarouselItem key={screenshot.alt}>
                        <div className="p-1">
                          <Card className="overflow-hidden">
                            <CardContent className="flex aspect-video items-center justify-center p-0">
                               <Image
                                src={screenshot.src}
                                alt={screenshot.alt}
                                data-ai-hint={screenshot.hint}
                                width={1200}
                                height={800}
                                className="object-cover w-full h-full"
                              />
                            </CardContent>
                          </Card>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              </CardContent>
              <CardFooter>
                 <Button asChild className="w-full bg-primary hover:bg-primary/90">
                    <Link href={app.storeLink} target="_blank">
                        View on App Store
                        <svg className="ml-2 h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.333 8.352c-.174-.834-.78-1.547-1.62-1.758-1.02-.25-2.04-.25-3.06-.25-1.923 0-3.617 1.103-4.667 1.103-1.083 0-2.437-.99-4.22-.99-1.922 0-3.682 1.02-4.762 2.97-.935 1.697-.253 4.542 1.103 6.953.723 1.282 1.62 2.776 2.828 2.776 1.176 0 1.62-.756 3.193-.756 1.54 0 2.01.756 3.226.756 1.248 0 2.042-1.494 2.734-2.743.818-1.43 1.14-2.81 1.158-2.842-.034-.017-2.95-1.157-2.984-4.525.017-2.842 2.33-4.135 2.454-4.242zm-6.958-3.34c.9-.99 1.557-2.285 1.4-3.512-1.21.05-2.583.74-3.516 1.76- .815.9-1.62 2.232-1.45 3.48 1.3.067 2.624-.833 3.566-1.728z" /></svg>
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
