"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import KitchenPhoto from "./photo";
import type { Photo } from "@/lib/kitchen";

const dishes = [
  {
    photo: "chebu",
    title: "Chebu Jën",
    note: "Seared fish, jollof rice and vegetables simmered in tomato broth.",
  },
  {
    photo: "yassa",
    title: "Chicken yassa",
    note: "Marinated onions, mustard and citrus over chicken, greens and white rice.",
  },
  {
    photo: "roast",
    title: "Roast chicken",
    note: "A French Sunday classic with ribbons of squash and a rich pan jus.",
  },
] as const satisfies readonly { photo: Photo; title: string; note: string }[];

export default function Gallery() {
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
    <section className="dark-band archive" aria-label="Bistro archive">
      <div className="shell spread section-pad">
        <div className="gallery" ref={gallery}>
          {dishes.map((dish, i) => (
            <div
              key={dish.photo}
              className={"slide " + (active === i ? "active" : "")}
              aria-hidden={active !== i}
            >
              <KitchenPhoto
                name={dish.photo}
                sizes="(max-width: 767px) 88vw, 45vw"
              />
            </div>
          ))}
        </div>
        <div className="archive-copy" data-reveal>
          <p className="kicker">From the bistro archive</p>
          <div aria-live="polite" aria-atomic="true">
            <div className="grid">
              {dishes.map((dish, index) => (
                <div
                  className="dish-caption"
                  key={dish.photo}
                  aria-hidden={index !== active}
                >
                  <h2>{dish.title}</h2>
                  <p className="prose-copy">{dish.note}</p>
                </div>
              ))}
            </div>
            {failed && <p>Photo unavailable. Try another dish.</p>}
          </div>
          <div
            className="gallery-bar"
            role="group"
            aria-label="Bistro photo gallery"
          >
            <button
              type="button"
              aria-label="Previous dish"
              onClick={() => change(-1)}
            >
              <span aria-hidden>←</span>
            </button>
            <div className="gallery-track" aria-hidden>
              {dishes.map((dish, index) => (
                <span
                  className={active === index ? "current" : ""}
                  key={dish.photo}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next dish"
              onClick={() => change(1)}
            >
              <span aria-hidden>→</span>
            </button>
          </div>
          <Link className="textlink" href="/food">
            Our food today
          </Link>
        </div>
      </div>
    </section>
  );
}
