import Link from "next/link";
import KitchenPhoto from "@/lib/components/photo";
export const metadata = {
  title: "Our food",
  description:
    "Explore the refrigerated meals and yassa sauce Chef Mélanie Delcourt is developing for grocers and specialty markets.",
};

export default function Food() {
  return (
    <>
      <section className="shell spread section-pad">
        <div data-entrance>
          <p className="kicker">The wholesale line</p>
          <h1>
            From the bistro <em>to your shelves.</em>
          </h1>
          <p className="prose-copy">
            At Le Succulent, Mélanie served fish with Senegalese jollof rice and
            roast chicken with a rich pan jus. She’s drawing on that menu as she
            develops refrigerated, ready-made dishes for New York grocers.
          </p>
          <Link className="textlink" href="/wholesale">
            Request launch details <span aria-hidden>↗</span>
          </Link>
        </div>
        <figure>
          <div className="dish">
            <KitchenPhoto
              name="chebu"
              sizes="(max-width: 767px) 90vw, 44vw"
              priority
            />
          </div>
          <figcaption>Chebu Jën from the Park Slope bistro</figcaption>
        </figure>
      </section>
      <section className="dark-band">
        <div className="shell spread section-pad">
          <figure className="order-last md:order-first">
            <div className="dish">
              <KitchenPhoto
                name="yassa"
                sizes="(max-width: 767px) 90vw, 44vw"
              />
            </div>
            <figcaption>Chicken yassa as served at Le Succulent</figcaption>
          </figure>
          <div data-reveal>
            <p className="kicker">In development</p>
            <h2>
              Mélanie’s <em>yassa sauce</em>
            </h2>
            <p className="prose-copy">
              At the bistro, a sauce of marinated onions, citrus and mustard
              brought a sharp, sweet edge to chicken or fish. A bed of white
              rice caught every last spoonful.
            </p>
            <p className="prose-copy">
              Mélanie is also developing the sauce as a separate product. Ask
              about packaging and availability for your store.
            </p>
            <Link className="cta" href="/wholesale?interest=yassa">
              Ask about yassa <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
