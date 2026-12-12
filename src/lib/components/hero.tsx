"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import KitchenPhoto from "./photo";
import type { Photo } from "@/lib/kitchen";

const dishes = [
  { photo: "chebu", title: "Chebu Jën" },
  { photo: "yassa", title: "Chicken yassa" },
  { photo: "roast", title: "Roast chicken" },
] as const satisfies readonly { photo: Photo; title: string }[];

export default function Hero() {
  const [active, setActive] = useState(0);
  const gallery = useRef<HTMLDivElement>(null);
  const requested = useRef(0);
  const [failed, setFailed] = useState(false);

  async function change(step: number) {
    const index = (requested.current + step + dishes.length) % dishes.length;
    requested.current = index;
    const image = gallery.current?.querySelectorAll("img")[index];
    try {
      await image?.decode();
      if (requested.current !== index) return;
      setActive(index);
      setFailed(false);
    } catch {
      if (requested.current === index) setFailed(true);
    }
  }

  return (
    <section className="hero" aria-label="Le Succulent">
      <div className="gallery" ref={gallery}>
        {dishes.map((dish, i) => (
          <div
            key={dish.photo}
            className={"slide " + (active === i ? "active" : "")}
            aria-hidden={active !== i}
          >
            <KitchenPhoto
              name={dish.photo}
              sizes="(max-width: 767px) 100vw, 70vw"
              priority={i === 0}
            />
          </div>
        ))}
      </div>
      <div className="hero-shade" />
      <div className="shell hero-inner">
        <div className="hero-copy" data-entrance>
          <p className="kicker">Brooklyn, New York</p>
          <h1>
            French &amp;
            <br />
            <em>West African</em>
            <br />
            cooking<span className="text-gold">.</span>
          </h1>
          <p className="intro">
            Chef Mélanie Delcourt is bringing the flavors of her Park Slope
            bistro to a new line of refrigerated meals for grocery stores.
          </p>
          <Link className="cta" href="/food">
            Explore our food <span aria-hidden>→</span>
          </Link>
        </div>
        <div
          className="gallery-bar"
          role="group"
          aria-label="Bistro photo gallery"
        >
          <div className="text-right" aria-live="polite" aria-atomic="true">
            <p className="eyebrow">Bistro archive</p>
            <p key={active} className="caption">
              {failed ? "Photo unavailable" : dishes[active].title}
            </p>
          </div>
          <button
            type="button"
            aria-label="Previous dish"
            onClick={() => change(-1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next dish"
            onClick={() => change(1)}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
