import { Logo } from "./logo";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Logo />
        <nav className="hidden md:flex">
          <ul className="flex items-center space-x-2">
            <li>
              <Button variant="link" asChild>
                <a href="#features">Características</a>
              </Button>
            </li>
            <li>
              <Button variant="link" asChild>
                <a href="#faq">Preguntas Frecuentes</a>
              </Button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
