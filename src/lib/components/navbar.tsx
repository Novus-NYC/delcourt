"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { kitchen } from "@/lib/kitchen";
import logo from "@/app/icon.png";

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    const desktop = matchMedia("(min-width: 768px)");
    const resize = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    desktop.addEventListener("change", resize);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
      desktop.removeEventListener("change", resize);
    };
  }, [open]);
  return (
    <header
      className="mast"
      ref={header}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false);
      }}
    >
      <div className="shell flex min-h-[84px] items-center justify-between gap-4">
        <Link
          href="/"
          className="brand flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <Image
            src={logo}
            width={46}
            height={46}
            alt=""
            priority
            className="rounded-full"
          />
          <span className="font-display">{kitchen.brand}</span>
        </Link>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle md:hidden"
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"} <span aria-hidden>{open ? "×" : "☰"}</span>
        </button>
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`site-nav ${open ? "is-open" : ""}`}
        >
          {kitchen.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={path === item.href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/wholesale"
            className="nav-inquire"
            onClick={() => setOpen(false)}
            aria-current={path === "/wholesale" ? "page" : undefined}
          >
            Wholesale <span aria-hidden>↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
