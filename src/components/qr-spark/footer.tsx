import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="py-8 bg-transparent border-t">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <Logo />
        <p className="text-sm text-muted-foreground">
          Hecho con ❤️ por el equipo de QR Spark
        </p>
      </div>
    </footer>
  );
}
