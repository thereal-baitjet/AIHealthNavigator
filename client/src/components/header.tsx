import { Activity } from "lucide-react";
import { Link } from "wouter";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" data-testid="link-home">
          <div className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-lg px-2 py-1 -ml-2">
            <Activity className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">
              Health Navigator
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <Link href="/privacy">
            <Button variant="ghost" data-testid="button-privacy">
              Privacy Policy
            </Button>
          </Link>
          <Link href="/analyze">
            <Button data-testid="button-get-started">
              Get Started
            </Button>
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
