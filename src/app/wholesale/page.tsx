import Inquiry from "@/lib/components/inquiry";
import { kitchen } from "@/lib/kitchen";

export const metadata = {
  title: "Wholesale inquiries",
  description:
    "Connect with Chef Mélanie Delcourt about Le Succulent’s upcoming refrigerated meals and yassa sauce for grocery stores and specialty markets.",
};
export default async function Wholesale({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string | string[] }>;
}) {
  const { interest } = await searchParams;
  return (
    <section className="shell spread section-pad items-start wholesale">
      <header data-entrance>
        <p className="kicker">Wholesale inquiries</p>
        <h1>
          Stock
          <br /> Le Succulent
        </h1>
        <p className="prose-copy">
          Mélanie is developing the first wholesale selection for grocery stores
          and specialty markets. Tell her about your business and ask about
          launch dates, pack sizes or pricing.
        </p>
        <a href={"mailto:" + kitchen.email} className="textlink break-all">
          {kitchen.email} <span aria-hidden>↗</span>
        </a>
      </header>
      <Inquiry sauce={interest === "yassa"} />
    </section>
  );
}
