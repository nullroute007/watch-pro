import type { Metadata } from "next";
import LuxuryPolish from "@/components/LuxuryPolish";
import Preloader from "@/components/Preloader";
import Callouts from "@/components/Callouts";
import Craft from "@/components/AwwwardsFX";
import Collector from "@/components/Collector";
import CustomCursor from "@/components/CustomCursor";
import MoreFX from "@/components/MoreFX";
import ScrollEffects from "@/components/ScrollEffects";
import SweepReveal from "@/components/SweepReveal";
import VideoSection from "@/components/VideoSection";
import BoxVideo from "@/components/BoxVideo";
import WatchBox from "@/components/WatchBox";
import WatchShowcase from "@/components/WatchShowcase";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return (
    <>
      <Preloader />
      <LuxuryPolish />
      <main>
        <WatchShowcase />
        {process.env.NODE_ENV === "development" && <VideoSection />}
        <SweepReveal />
        {process.env.NODE_ENV === "development" ? <BoxVideo /> : <WatchBox />}
        <Craft />
        <Callouts />
        <Collector />
        <MoreFX />
        <ScrollEffects />
      </main>
      <CustomCursor />
    </>
  );
}














