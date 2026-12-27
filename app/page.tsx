import Link from "next/link";
import Intro from "./intro";

export default function Home() {
  return (
    <>
      <Intro title="Moki Cakes">
        Cakes for birthdays, big days, and just because. Our online bakery is coming soon.
      </Intro>
      <Link href="/shop" className="mt-8 inline-block rounded-full bg-[#81344b] px-7 py-3 text-white">
        Visit the shop
      </Link>
    </>
  );
}
