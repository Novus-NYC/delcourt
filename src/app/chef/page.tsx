import Link from "next/link";
import KitchenPhoto from "@/lib/components/photo";
import { kitchen } from "@/lib/kitchen";
export const metadata = {
  title: "Chef Mélanie Delcourt",
  description:
    "From Cameroon and Le Cordon Bleu Paris to Park Slope, discover the chef behind Le Succulent and read the bistro’s press coverage.",
};

export default function Chef() {
  return (
    <article>
      <header className="shell spread section-pad">
        <div className="chef-portrait">
          <KitchenPhoto
            name="chef"
            sizes="(max-width: 767px) 90vw, 43vw"
            priority
          />
        </div>
        <div data-entrance>
          <p className="kicker">The chef</p>
          <h1>
            Mélanie <em>Delcourt</em>
          </h1>
          <p className="prose-copy">
            Mélanie grew up cooking in Cameroon. In Paris, where she originally
            went to study law, she discovered more of West Africa’s cooking
            through the city’s African communities.
          </p>
          <p className="prose-copy">
            She changed course and trained at Le Cordon Bleu Paris. She went on
            to cook at the Ritz and the Palais de Tokyo, and worked with chefs
            Thierry Marx and Jean-François Piège.
          </p>
        </div>
      </header>
      <section className="dark-band">
        <div className="shell spread section-pad">
          <div data-reveal>
            <p className="kicker">Brooklyn, 2019</p>
            <h2>
              The Park Slope <em>years</em>
            </h2>
            <p className="prose-copy">
              In January 2019, Mélanie and her husband Xavier opened Le
              Succulent on Fifth Avenue. She ran the kitchen and he welcomed
              diners. That December, Ligaya Mishan reviewed the bistro for The
              New York Times.
            </p>
            <p className="prose-copy">
              The restaurant closed in 2023. Mélanie is now adapting her cooking
              for a new setting, the refrigerated shelves of neighborhood
              grocery stores.
            </p>
            <Link href="/food" className="textlink">
              Discover the food <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="dish">
            <KitchenPhoto name="bistro" sizes="(max-width: 767px) 90vw, 43vw" />
          </div>
        </div>
      </section>
      <section className="shell section-pad">
        <h2>In the press</h2>
        <ul className="mt-10 border-b border-rule">
          {kitchen.press.map((article) => (
            <li key={article.name} data-reveal>
              <a className="press" href={article.href}>
                <span>
                  {article.name} · {article.year}
                </span>
                <span
                  className="font-display text-2xl leading-tight"
                  lang={article.name === "French Morning" ? "fr" : "en"}
                >
                  {article.title}
                </span>
                <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
