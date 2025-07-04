import Link from "next/link";
import { MartianRoverIcon } from "@/components/icons";
import { Button } from "./ui/button";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex items-center justify-between">
        <Link href="#" className="flex items-center justify-center" prefetch={false}>
          <MartianRoverIcon className="h-6 w-6 text-primary" />
          <span className="ml-2 text-lg font-bold font-headline">MartianRover</span>
        </Link>
        <nav className="hidden lg:flex gap-4 sm:gap-6">
          <Link href="#services" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
            Services
          </Link>
          <Link href="#apps" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
            Apps
          </Link>
          <Link href="#websites" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
            Websites
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Button asChild>
              <Link href="#contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
