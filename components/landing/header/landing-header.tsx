"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { NAV_LINKS, SIGN_IN, START } from "@/lib/landing/nav";
import { MenuButton } from "./menu-button";
import { MobileMenu } from "./mobile-menu";
import { useScrolled } from "./use-scrolled";
import "./header.css";

function DesktopLinks() {
  return (
    <ul className="hidden items-center lg:flex">
      {NAV_LINKS.map(({ href, label }) => (
        <li key={href}>
          <a href={href} className="header-link">
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function LandingHeader() {
  const isFloating = useScrolled(24);
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [isOpen]);

  return (
    <header ref={headerRef} data-floating={isFloating} className="landing-header">
      <nav aria-label="Main" className="header-bar">
        <Link href="/" aria-label="Obsly home" className="rounded-lg text-(--cobalt) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--cobalt)">
          <Logo />
        </Link>
        <DesktopLinks />
        <div className="flex items-center gap-1.5">
          <Link href={SIGN_IN} className="header-link hidden sm:block">
            Sign in
          </Link>
          <Link href={START} className="landing-button header-cta">
            Start free
          </Link>
          <MenuButton ref={toggleRef} isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />
        </div>
      </nav>
      <AnimatePresence>{isOpen && <MobileMenu onClose={() => setIsOpen(false)} />}</AnimatePresence>
    </header>
  );
}
