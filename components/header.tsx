import Link from "next/link"

const navLinks = [
  { href: "#projects", label: "Things I make" },
  { href: "#elsewhere", label: "Away from the screen" },
]

export function Header() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-6 px-6 sm:px-8 md:px-12">
        <Link href="/" className="font-medium tracking-tight text-foreground transition-colors hover:text-primary">
          Pietro Rampazzo<span className="text-primary">.</span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-5 text-sm">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline">
              {link.label}
            </a>
          ))}
          <a href="mailto:pietro@rampazzo.eu" className="border-b border-primary pb-0.5 font-medium text-foreground transition-colors hover:text-primary">
            Get in touch
          </a>
        </nav>
      </div>
    </header>
  )
}
