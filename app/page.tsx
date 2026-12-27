import Link from "next/link";
import CakePlaceholder from "./cake-placeholder";

export default function Home() {
  return (
    <div className="grid items-center gap-12 md:grid-cols-[1.15fr_1fr]">
      <div className="space-y-stack text-center md:text-left">
        <p className="eyebrow">Moki Cakes</p>
        <h1 className="display">
          For birthdays,<br /> big days &amp;<br /> <em className="text-berry">just because.</em>
        </h1>
        <p className="lead mx-auto md:mx-0">Our online bakery is coming soon.</p>
        <div className="flex flex-wrap justify-center gap-3 md:justify-start">
          <Link href="/shop" className="button">Visit the shop</Link>
          <Link href="/custom-cakes" className="button button-outline">Custom cakes</Link>
        </div>
      </div>
      <div className="card mx-auto w-full max-w-md rounded-t-full bg-blush">
        <CakePlaceholder />
      </div>
    </div>
  );
}
