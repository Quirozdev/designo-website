import HeroSection from "@/features/about/components/hero-section";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
};

export default function Page() {
  return (
    <>
      <HeroSection />
    </>
  );
}
