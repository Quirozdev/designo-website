import LinkButton from "@/shared/components/link-button";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="bg-peach relative flex flex-col overflow-hidden px-6 pt-20 pb-100 md:mx-10 md:rounded-2xl md:px-14 md:pb-120 xl:py-36.25">
      <Image
        src="/images/home/desktop/bg-pattern-hero-home.svg"
        alt=""
        width={640}
        height={639}
        className="absolute top-28 left-0 min-w-160 md:left-40 xl:top-0 xl:left-108"
      />
      <div className="z-10 flex flex-col items-center gap-y-6 xl:items-start xl:gap-y-10">
        <div className="flex flex-col gap-y-3.5 text-center xl:max-w-135 xl:gap-y-4 xl:text-left">
          <h1 className="md:text-preset-1 text-[32px] leading-9 font-medium text-white md:leading-12">
            Award-winning custom designs and digital branding solutions
          </h1>
          <p className="text-preset-4 text-white md:mx-auto md:max-w-111.25 xl:mx-0">
            With over 10 years in the industry, we are experienced in creating
            fully responsive websites, app design, and engaging brand
            experiences. Find out more about our services.
          </p>
        </div>
        <LinkButton href="/about">Learn More</LinkButton>
      </div>
      <Image
        src="/images/home/desktop/image-hero-phone.png"
        alt="Phone with the text 'frame' in it"
        width={624}
        height={913}
        className="absolute top-[40%] left-1/2 min-w-135 -translate-x-1/2 md:top-[30%] xl:top-[-5%] xl:right-0 xl:translate-x-0"
      />
    </section>
  );
}
