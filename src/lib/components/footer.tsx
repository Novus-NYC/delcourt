import Link from "next/link";
import { kitchen } from "@/lib/kitchen";
export default function Footer() {
  return (
    <footer className="bg-ink text-cream border-t border-white/15">
      <div className="shell flex flex-wrap justify-between items-start gap-9 py-14">
        <div>
          <Link href="/" className="font-display text-4xl text-gold">
            {kitchen.brand}
          </Link>
          <p className="mt-3 text-sm text-cream/75">Brooklyn, New York</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col text-sm">
          {kitchen.nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <Link href="/wholesale">Wholesale</Link>
        </nav>
        <div className="flex flex-col text-sm">
          <a href={"mailto:" + kitchen.email}>{kitchen.email}</a>
          <a href="https://novusnyc.org">Made by Novus</a>
          <p className="text-cream/70 mt-4">
            © {new Date().getFullYear()} Le Comptoir, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
