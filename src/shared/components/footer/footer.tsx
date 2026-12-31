import UnderlinedLink from "@/shared/components/underlined-link";
import Logo from "@/shared/components/logo";
import Separator from "@/shared/components/separator";
import SocialMediaSection from "@/shared/components/footer/social-media-section";
import { LINKS } from "@/core/config/navigation.config";
import LetsTalkSection from "@/shared/components/footer/lets-talk-section";

export default function Footer() {
  return (
    <footer className="mt-64 bg-black py-16 md:mt-80">
      <LetsTalkSection className="mx-6 -mt-60 mb-16 md:mx-10 md:-mt-80 xl:mx-auto xl:-mt-68 xl:max-w-268" />
      <div className="mx-auto flex max-w-6xl flex-col gap-y-10 px-6 md:px-10">
        <div className="flex flex-col items-center gap-y-8 md:flex-row md:justify-between">
          <Logo type="light" />
          <Separator className="md:hidden" />
          <div className="flex flex-col items-center gap-y-8 text-center md:flex-row md:gap-x-10.5">
            {LINKS.map((link) => {
              return (
                <UnderlinedLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  className="text-sm"
                />
              );
            })}
          </div>
        </div>
        <Separator className="hidden md:block" />
        <div className="flex flex-col gap-y-8 md:flex-row md:gap-x-2.5 xl:gap-x-7.5">
          <p className="text-preset-4 flex flex-col text-center text-white opacity-50 md:min-w-55.75 md:text-left xl:min-w-87.5">
            <span className="font-bold">Designo Central Office</span>
            <span>3886 Wellington Street</span>
            <span>Toronto, Ontario M9C 3J5</span>
          </p>
          <p className="text-preset-4 flex flex-col text-center text-white opacity-50 md:min-w-55.75 md:text-left xl:min-w-87.5">
            <span className="font-bold">Contact Us (Central Office)</span>
            <span>P : +1 253-863-8967</span>
            <span>M : contact@designo.co</span>
          </p>
          <div className="flex justify-center md:ml-auto md:items-end">
            <SocialMediaSection />
          </div>
        </div>
      </div>
    </footer>
  );
}
