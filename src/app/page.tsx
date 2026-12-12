import Link from "next/link";
import Hero from "@/lib/components/hero";
import KitchenPhoto from "@/lib/components/photo";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="shell spread section-pad">
        <div data-reveal>
          <p className="kicker">The chef</p>
          <h2>
            From Cameroon to Paris to <em>Park Slope.</em>
          </h2>
          <p className="prose-copy">
            Mélanie Delcourt trained at Le Cordon Bleu in Paris. In Brooklyn,
            she put chicken yassa and French classics on the same menu at Le
            Succulent.
          </p>
          <Link href="/chef" className="textlink">
            Meet Mélanie <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="portrait-pair" data-reveal>
          <div className="room">
            <KitchenPhoto name="bistro" sizes="(max-width:767px) 63vw, 32vw" />
          </div>
          <div className="portrait">
            <KitchenPhoto name="chef" sizes="(max-width:767px) 52vw, 25vw" />
          </div>
        </div>
      </section>
      <section className="dark-band">
        <div className="shell section-pad" data-reveal>
          <p className="kicker">Wholesale</p>
          <h2>For your refrigerated case</h2>
          <p className="prose-copy">
            Buying for a New York grocery store or specialty market? Ask Mélanie
            about the first dishes and launch timing.
          </p>
          <Link className="cta" href="/wholesale">
            Wholesale inquiries <span aria-hidden>↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
