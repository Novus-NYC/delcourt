import Link from "next/link";
import Gallery from "@/lib/components/gallery";
import KitchenPhoto from "@/lib/components/photo";

export default function Home() {
  return (
    <>
      <section className="hero" aria-label="Le Succulent">
        <div className="cover-photo">
          <KitchenPhoto
            name="sauce"
            sizes="(max-aspect-ratio: 16/9) 178vh, 108vw"
            priority
          />
        </div>
        <div className="hero-copy" data-entrance>
          <p className="place">Brooklyn, New York</p>
          <h1>Le Succulent</h1>
          <p className="signature">French &amp; West African cuisine</p>
          <Link className="discover" href="/food">
            Discover our food
          </Link>
        </div>
        <a
          className="down"
          href="#maison"
          aria-label="Scroll to the chef’s story"
        >
          <span aria-hidden />
        </a>
      </section>
      <section id="maison" className="maison shell section-pad">
        <div className="maison-room" data-reveal>
          <KitchenPhoto name="bistro" sizes="(max-width:767px) 45vw, 25vw" />
        </div>
        <div className="maison-copy" data-reveal>
          <p className="kicker">Chef Mélanie Delcourt</p>
          <h2>
            A kitchen of <br />
            two traditions
          </h2>
          <p className="prose-copy">
            At her Park Slope bistro, Mélanie served Senegalese chicken yassa
            alongside French classics. Now the Cameroon-born, Paris-trained chef
            is bringing those flavors to a new line of refrigerated meals for
            New York grocers.
          </p>
          <Link href="/chef" className="textlink">
            Meet Mélanie
          </Link>
        </div>
        <div className="maison-chef" data-reveal>
          <KitchenPhoto name="chef" sizes="(max-width:767px) 45vw, 23vw" />
        </div>
      </section>
      <Gallery />
      <section className="retail section-pad">
        <div className="shell" data-reveal>
          <p className="kicker">For retailers</p>
          <h2>Le Succulent in your store</h2>
          <p className="prose-copy">
            Ask Mélanie about the first selection of prepared dishes, her yassa
            sauce and wholesale availability.
          </p>
          <Link className="textlink" href="/wholesale">
            Wholesale inquiries
          </Link>
        </div>
      </section>
    </>
  );
}
