"use client";
import Link from "next/link";
import Image from "next/image";
import WhiteLogo from "../../White Logo.png";

export const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur-md border-b border-violet-500/10 shadow-[0_18px_40px_-24px_rgba(168,85,247,0.3)]">
      <nav className="container mx-auto flex items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-violet-500/20 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.06)] backdrop-blur-xl">
            <Image
              src={WhiteLogo}
              width={24}
              height={24}
              alt="Kreativerz AI logo"
              className="h-6 w-6"
            />
          </span>
          <span className="text-base font-semibold tracking-tight text-white">
            Kreativerz
          </span>
        </Link>

        <a
          href="https://tally.so/r/jaJrP4"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-violet-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition duration-300 hover:shadow-violet-500/40 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-violet-400/40"
        >
          Get The Free Guide
        </a>
      </nav>
    </header>
  );
};

