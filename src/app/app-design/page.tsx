import HeroSection from "@/features/app-design/components/hero-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "App Design",
};

export default function Page() {
  return (
    <>
      <HeroSection />
    </>
  );
}
