import UnderlinedLink from "@/shared/components/underlined-link";
import Logo from "@/shared/components/logo";
import Separator from "@/shared/components/separator";
import SocialMediaSection from "@/shared/components/footer/social-media-section";

export default function Footer() {
  return (
    <footer className="mt-30 bg-black px-6 py-16 md:mt-17 md:px-10 xl:mt-40">
      <div className="max-w-6-xl mx-auto flex flex-col gap-y-10">
        <div className="flex flex-col items-center gap-y-8 md:flex-row md:justify-between">
          <Logo type="light" />
          <Separator className="md:hidden" />
          <div className="flex flex-col items-center gap-y-8 text-center md:flex-row md:gap-x-10.5">
            <UnderlinedLink
              href="/company"
              label="Company"
              className="text-sm"
            />
            <UnderlinedLink
              href="/locations"
              label="Locations"
              className="text-sm"
            />
            <UnderlinedLink
              href="/contact"
              label="Contact"
              className="text-sm"
            />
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
