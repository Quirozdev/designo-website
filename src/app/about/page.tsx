import AboutSection from "@/features/about/components/about-section";
import HeroSection from "@/features/about/components/hero-section";
import LocationsSection from "@/features/locations/components/locations-section";
import { locations } from "@/features/locations/data/locations";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
};

export default function Page() {
  return (
    <>
      <HeroSection />
      <AboutSection
        title="World-class talent"
        descriptions={[
          "We are a crew of strategists, problem-solvers, and technologists. Every design is thoughtfully crafted from concept to launch, ensuring success in its given market. We are constantly updating our skills in a myriad of platforms.",
          "Our team is multi-disciplinary and we are not merely interested in form — content and meaning are just as important. We give great importance to craftsmanship, service, and prompt delivery. Clients have always been impressed with our high-quality outcomes that encapsulates their brand’s story and mission.",
        ]}
        alt="Woman looking at multiple arth photos"
        mobile={{
          src: "/images/about/mobile/image-world-class-talent.jpg",
          width: 375,
          height: 320,
        }}
        tablet={{
          src: "/images/about/tablet/image-world-class-talent.jpg",
          width: 689,
          height: 320,
        }}
        desktop={{
          src: "/images/about/desktop/image-world-class-talent.jpg",
          width: 476,
          height: 640,
        }}
      />
      <LocationsSection locations={locations} />
    </>
  );
}
