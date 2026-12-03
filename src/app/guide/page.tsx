import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GuideView from "@/components/GuideView";

export const metadata: Metadata = {
  title: "Complete Guide to Hanuman | Hanuman Chalisa",
  description: "Birth, names, childhood, Ramayana and Mahabharata, powers, symbolism, worship, mantras, festivals, temples and life lessons of Lord Hanuman.",
};

export default function GuidePage() {
  return (
    <>
      <PageHero kicker="Complete guide" title="Hanuman" deva="श्री हनुमान जी का संपूर्ण परिचय" text="Birth, names, stories, powers, worship, mantras, temples and life lessons, with the source of every story." />
      <GuideView />
    </>
  );
}
