"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { kitchen } from "@/lib/kitchen";
import KitchenPhoto from "./photo";

export default function Navbar() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    menu.current?.close();
  }, [path]);

  const close = () => menu.current?.close();
  const wholesale = { href: "/wholesale", label: "Wholesale" };

  return (
    <header
      className={`mast ${path === "/" ? "on-cover" : ""} ${scrolled ? "scrolled" : ""}`}
    >
      <div className="mast-inner">
        <button
          type="button"
          className="menu-toggle"
          aria-controls="main-navigation"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => {
            menu.current?.showModal();
            setOpen(true);
          }}
        >
          <span className="menu-lines" aria-hidden /> Menu
        </button>
        <Link href="/" className="brand" aria-label="Le Succulent home">
          <span aria-hidden>
            L<i>S</i>
          </span>
        </Link>
        <Link
          href={wholesale.href}
          className="nav-inquire"
          aria-current={path === wholesale.href ? "page" : undefined}
        >
          Wholesale
        </Link>
      </div>
      <dialog
        id="main-navigation"
        ref={menu}
        onClose={() => setOpen(false)}
        aria-label="Site menu"
      >
        <div className="menu-panel">
          <button className="menu-toggle" type="button" onClick={close}>
            <span className="menu-lines close-lines" aria-hidden />
            Close
          </button>
          <nav className="site-nav" aria-label="Main navigation">
            {[...kitchen.nav, wholesale].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={path === item.href ? "page" : undefined}
                onClick={close}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a className="menu-email" href={"mailto:" + kitchen.email}>
            {kitchen.email}
          </a>
        </div>
        <div className="menu-image">
          <KitchenPhoto name="bistro" sizes="50vw" />
        </div>
      </dialog>
    </header>
  );
}
