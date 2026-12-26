"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

const navLinks = [
  { href: "#top", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#elsewhere", label: "Elsewhere" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/40 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-14 max-w-2xl items-center justify-between px-6">
        <Link href="/" className="animate-gradient bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text font-semibold tracking-tight text-transparent">
          Pietro Rampazzo
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-primary">
              {link.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="rounded-md p-2 text-muted-foreground transition-colors hover:text-foreground"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {isOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-border/40 bg-background md:hidden">
          <div className="mx-auto flex max-w-2xl flex-col px-6 py-3">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="py-3 text-sm text-muted-foreground transition-colors hover:text-foreground">
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
