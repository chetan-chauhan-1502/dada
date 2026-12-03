import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SongsPlayer from "@/components/SongsPlayer";

export const metadata: Metadata = { title: "Songs | Hanuman Chalisa", description: "Play the Hanuman Chalisa, aarti and bhajans." };

export default function SongsPage() {
  return (
    <>
      <PageHero kicker="Songs and aarti" title="Bhajans" deva="भजन और आरती" text="Play the Hanuman Chalisa and other devotional songs. Add any YouTube link to build your own queue." />
      <SongsPlayer />
    </>
  );
}
