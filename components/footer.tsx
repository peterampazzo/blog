import Link from "next/link"

export function Footer() {
  return (
    <footer className="flex flex-col items-start justify-between gap-4 border-t border-border py-8 text-sm text-muted-foreground sm:flex-row sm:items-center">
      <p>Made on the internet, from Copenhagen. © {new Date().getFullYear()} Pietro Rampazzo</p>
      <Link href="/posts" className="transition-colors hover:text-foreground">
        Older notes
      </Link>
    </footer>
  )
}
