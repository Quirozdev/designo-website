import ArtDirectedImage from "@/shared/components/art-directed-image";
import ArtDirectedSVG from "@/shared/components/art-directed-svg";

export default function HeroSection() {
  return (
    <section className="bg-peach -mb-30 flex flex-col overflow-hidden md:mx-10 md:mb-auto md:rounded-2xl xl:flex-row-reverse xl:items-center">
      <ArtDirectedImage
        alt="People working together with laptops, tablets and notebooks"
        sizes="(min-width: 80rem) 476px, (min-width: 48rem) 689px, 100vw"
        mobile={{
          src: "/images/about/mobile/image-about-hero.jpg",
          width: 375,
          height: 320,
        }}
        tablet={{
          src: "/images/about/tablet/image-about-hero.jpg",
          width: 689,
          height: 320,
        }}
        desktop={{
          src: "/images/about/desktop/image-about-hero.jpg",
          width: 476,
          height: 480,
        }}
        className="min-w-fit md:rounded-t-2xl xl:min-h-120 xl:rounded-none xl:rounded-r-2xl"
        pictureClassName="z-10"
      />
      <div className="relative flex flex-col gap-y-6 px-6 py-20 text-center md:gap-y-8 md:px-15 md:py-16 xl:text-left">
        <ArtDirectedSVG
          alt=""
          mobile={{
            src: "/images/about/mobile/bg-pattern-hero-about-mobile.svg",
          }}
          tablet={{
            src: "/images/about/desktop/bg-pattern-hero-about-desktop.svg",
          }}
          desktop={{
            src: "/images/about/desktop/bg-pattern-hero-about-desktop.svg",
          }}
          className="absolute -top-32 right-0 min-h-fit min-w-fit md:-top-100 md:right-40 xl:-top-52 xl:right-0"
        />
        <h1 className="z-10 text-[32px] leading-9 font-medium text-white md:text-[48px] md:leading-12">
          About Us
        </h1>
        <p className="text-preset-4 z-10 text-white">
          Founded in 2010, we are a creative agency that produces lasting
          results for our clients. We’ve partnered with many startups,
          corporations, and nonprofits alike to craft designs that make real
          impact. We’re always looking forward to creating brands, products, and
          digital experiences that connect with our clients’ audiences.
        </p>
      </div>
    </section>
  );
}
