"use client";

import MobileMenu from "@/shared/components/header/mobile-menu";
import UnderlinedLink from "@/shared/components/underlined-link";
import Logo from "@/shared/components/logo";
import { useInertBackground } from "@/shared/hooks/use-inert-background";
import { useKeyDown } from "@/shared/hooks/use-key-down";
import { useRemoveVerticalScrolling } from "@/shared/hooks/use-remove-vertical-scrolling";
import { useCallback, useState } from "react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const hideMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  useKeyDown({
    key: "Escape",
    onKeyDown: () => {
      if (!isMobileMenuOpen) return;
      hideMobileMenu();
    },
  });

  useInertBackground({ shouldBeInert: isMobileMenuOpen });

  useRemoveVerticalScrolling({ shouldRemove: isMobileMenuOpen });

  return (
    <header className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-9 md:px-10 md:py-16">
      <Logo type="dark" />
      <nav className="hidden items-center gap-x-10.5 md:flex">
        <UnderlinedLink
          href="/company"
          label="Company"
          className="text-dark-grey text-sm"
        />
        <UnderlinedLink
          href="/locations"
          label="Locations"
          className="text-dark-grey text-sm"
        />
        <UnderlinedLink
          href="/contact"
          label="Contact"
          className="text-dark-grey text-sm"
        />
      </nav>
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onChange={() => setIsMobileMenuOpen((curr) => !curr)}
      />
    </header>
  );
}
