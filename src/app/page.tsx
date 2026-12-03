import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Today from "@/components/Today";
import Reader from "@/components/Reader";
import Mala from "@/components/Mala";
import Story from "@/components/Story";
import Names from "@/components/Names";
import Diya from "@/components/Diya";
import Quiz from "@/components/Quiz";
import Faq from "@/components/Faq";
import GuideTeaser from "@/components/GuideTeaser";
import SongsTeaser from "@/components/SongsTeaser";

export default function Page() {
  return (
    <>
      <Hero />
      <Marquee />
      <Today />
      <Reader />
      <Mala />
      <Story />
      <Names />
      <Diya />
      <Quiz />
      <Faq />
      <GuideTeaser />
      <SongsTeaser />
    </>
  );
}
