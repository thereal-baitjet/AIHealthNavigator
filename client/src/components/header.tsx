import { Activity, History as HistoryIcon, LogIn, LogOut } from "lucide-react";
import { Link } from "wouter";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export function Header() {
  const { user, isLoading, isAuthenticated } = useAuth();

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
          {!isLoading && (
            <>
              {isAuthenticated ? (
                <>
                  <Link href="/history">
                    <Button variant="ghost" data-testid="button-history" className="gap-2">
                      <HistoryIcon className="h-4 w-4" />
                      <span className="hidden sm:inline">History</span>
                    </Button>
                  </Link>
                  <div className="flex items-center gap-2 ml-2">
                    {user && (
                      <Avatar className="h-8 w-8" data-testid="avatar-user">
                        {user.profileImageUrl && (
                          <AvatarImage src={user.profileImageUrl} alt={user.firstName || "User"} />
                        )}
                        <AvatarFallback>
                          {user.firstName?.[0] || 'U'}{user.lastName?.[0] || ''}
                        </AvatarFallback>
                      </Avatar>
                    )}
                    <a href="/api/logout">
                      <Button variant="ghost" size="sm" data-testid="button-logout" className="gap-2">
                        <LogOut className="h-4 w-4" />
                        <span className="hidden sm:inline">Logout</span>
                      </Button>
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <Link href="/analyze">
                    <Button data-testid="button-get-started" className="hidden sm:inline-flex">
                      Get Started
                    </Button>
                  </Link>
                  <a href="/api/login">
                    <Button variant="outline" data-testid="button-login" className="gap-2">
                      <LogIn className="h-4 w-4" />
                      <span className="hidden sm:inline">Login</span>
                    </Button>
                  </a>
                </>
              )}
            </>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
