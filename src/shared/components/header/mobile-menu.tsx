import { LINKS } from "@/core/config/navigation.config";
import UnderlinedLink from "@/shared/components/underlined-link";
import { cn } from "@/shared/utils/cn";
import Image from "next/image";

interface Props {
  isOpen: boolean;
  onChange: () => void;
}

export default function MobileMenu({ isOpen, onChange }: Props) {
  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-label={isOpen ? "Close mobile menu" : "Open mobile menu"}
        className="cursor-pointer"
        onClick={onChange}
      >
        {isOpen ? (
          <Image
            src="/images/shared/mobile/icon-close.svg"
            alt=""
            width={20}
            height={20}
          />
        ) : (
          <Image
            src="/images/shared/mobile/icon-hamburger.svg"
            alt=""
            width={24}
            height={20}
          />
        )}
      </button>
      <div
        id="mobile-navigation"
        inert={!isOpen}
        className={cn(
          "absolute top-full left-0 z-1001 flex min-h-dvh w-full flex-col opacity-0 transition-opacity duration-700 ease-in-out md:-left-10",
          isOpen && "opacity-100",
        )}
      >
        <nav className="flex flex-col gap-y-8 bg-black px-6 py-12">
          {LINKS.map((link) => {
            return (
              <UnderlinedLink
                key={link.href}
                href={link.href}
                label={link.label}
                onNavigate={onChange}
              />
            );
          })}
        </nav>
        <div className="flex-1 bg-black opacity-50" onClick={onChange}></div>
      </div>
    </div>
  );
}
