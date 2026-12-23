"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ActionLink } from "@/components/landing/action-link";
import { NAV_LINKS, SIGN_IN, START } from "@/lib/landing/nav";

const EASE = [0.22, 1, 0.36, 1] as const;

export function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      id="landing-menu"
      initial={{ opacity: 0, y: -12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.985, transition: { duration: 0.15 } }}
      transition={{ duration: 0.35, ease: EASE }}
      className="mt-2 origin-top rounded-2xl border border-(--line) bg-white p-3 shadow-[0_24px_60px_-20px_rgb(10_14_50/0.4)] lg:hidden"
    >
      <ul>
        {NAV_LINKS.map(({ href, label }) => (
          <li key={href} className="border-b border-(--line)">
            <a href={href} onClick={onClose} className="block px-3 py-3.5 text-xl font-medium tracking-tight">
              {label}
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Link href={SIGN_IN} className="landing-button bg-(--stone)">
          Sign in
        </Link>
        <ActionLink href={START}>Start free</ActionLink>
      </div>
    </motion.div>
  );
}
