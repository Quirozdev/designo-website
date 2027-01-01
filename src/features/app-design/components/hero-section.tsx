import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="bg-peach relative flex flex-col overflow-hidden px-6 py-26.25 md:mx-10 md:rounded-2xl md:px-14 md:py-16">
      <Image
        src="/images/app-design/desktop/bg-pattern-intro-app.svg"
        alt=""
        width={876}
        height={584}
        className="absolute top-12 right-0 min-w-219 md:-top-40 md:-right-32 xl:right-56"
      />
      <div className="z-10 flex flex-col items-center gap-y-6 xl:gap-y-10">
        <div className="flex flex-col gap-y-3.5 text-center xl:max-w-135 xl:gap-y-4">
          <h1 className="md:text-preset-1 text-[32px] leading-9 font-medium text-white md:leading-12">
            App Design
          </h1>
          <p className="text-preset-4 text-white md:mx-auto md:max-w-111.25 xl:mx-0">
            Our mobile designs bring intuitive digital solutions to your
            customers right at their fingertips.
          </p>
        </div>
      </div>
    </section>
  );
}
