import type { Metadata } from "next";
import Craft, { Preloader } from "@/components/AwwwardsFX";
import Collector from "@/components/Collector";
import CustomCursor from "@/components/CustomCursor";
import MoreFX from "@/components/MoreFX";
import ScrollEffects from "@/components/ScrollEffects";
import SweepReveal from "@/components/SweepReveal";
import VideoSection from "@/components/VideoSection";
import WatchBox from "@/components/WatchBox";
import WatchShowcase from "@/components/WatchShowcase";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return (
    <>
      <Preloader />
      <main>
        <WatchShowcase />
        {process.env.NODE_ENV === "development" && <VideoSection />}
        <SweepReveal />
        <WatchBox />
        <Craft />
        <Collector />
        <MoreFX />
        <ScrollEffects />
      </main>
      <CustomCursor />
    </>
  );
}




