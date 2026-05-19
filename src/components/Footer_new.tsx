import Link from "next/link";
import Image from "next/image";
import React from "react";
import { Container } from "@/components/Container";
import WhiteLogo from "../../White Logo.png";

export function Footer() {
  return (
    <div className="relative">
      <Container>
        <div className="grid max-w-screen-xl grid-cols-1 gap-10 pt-10 mx-auto mt-5 border-t border-violet-500/10 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <div>
              {" "}
              <Link
                href="/"
                className="flex items-center space-x-2 text-2xl font-semibold text-white"
              >
                <Image
                  src={WhiteLogo}
                  alt="Kreativerz"
                  width={32}
                  height={32}
                  className="w-8"
                />
                <span>Kreativerz</span>
              </Link>
            </div>

            <div className="max-w-md mt-4 text-gray-400">
              The Ultimate AI Image Generation Prompt Guide - Learn modern AI-powered creative workflows for creators, designers, and entrepreneurs.
            </div>
          </div>

          <div className="lg:col-span-1">
            <div>
              <h3 className="text-white font-semibold mb-4">Resources</h3>
              <div className="flex flex-col space-y-2">
                <a
                   href="https://tally.so/r/jaJrP4"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="text-gray-400 hover:text-violet-400 transition duration-300"
                 >
                   AI Image Guide
                 </a>
                <a
                   href="https://tally.so/r/jaJrP4"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="text-gray-400 hover:text-violet-400 transition duration-300"
                 >
                   Creative Tutorials
                 </a>
                <a
                   href="https://tally.so/r/jaJrP4"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="text-gray-400 hover:text-violet-400 transition duration-300"
                 >
                   AI Tools
                 </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div>
              <h3 className="text-white font-semibold mb-4">Follow Us</h3>
              <div className="flex space-x-6 text-gray-500 hover:text-violet-400 transition duration-300">
                <a
                   href="https://facebook.com/Dr.vixualz"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="text-gray-500 hover:text-violet-400 transition duration-300"
                 >
                   <span className="sr-only">Facebook</span>
                   <Facebook />
                 </a>
                <a
                   href="https://www.instagram.com/dicksonsunday712/"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="text-gray-500 hover:text-violet-400 transition duration-300"
                 >
                   <span className="sr-only">Instagram</span>
                   <Instagram />
                 </a>
                <a
                   href="https://www.tiktok.com/@drvixualz"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="text-gray-500 hover:text-violet-400 transition duration-300"
                 >
                   <span className="sr-only">TikTok</span>
                   <TikTok />
                 </a>
              </div>
            </div>
          </div>
        </div>

        <div className="my-10 text-sm text-center text-gray-500">
          Copyright © {new Date().getFullYear()} Kreativerz AI & Digital Skills Academy. All rights reserved.
        </div>
      </Container>
    </div>
  );
}

const Facebook = ({ size = 24 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07" />
  </svg>
);

const Instagram = ({ size = 24 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M16.98 0a6.9 6.9 0 0 1 5.08 1.98A6.94 6.94 0 0 1 24 7.02v9.96c0 2.08-.68 3.87-1.98 5.13A7.14 7.14 0 0 1 16.94 24H7.06a7.06 7.06 0 0 1-5.03-1.89A6.96 6.96 0 0 1 0 16.94V7.02C0 2.8 2.8 0 7.02 0h9.96zm.05 2.23H7.06c-1.45 0-2.7.43-3.53 1.25a4.82 4.82 0 0 0-1.3 3.54v9.92c0 1.5.43 2.7 1.3 3.58a5 5 0 0 0 3.53 1.25h9.88a5 5 0 0 0 3.53-1.25 4.73 4.73 0 0 0 1.4-3.54V7.02a5 5 0 0 0-1.3-3.49 4.82 4.82 0 0 0-3.54-1.3zM12 5.76c3.39 0 6.2 2.8 6.2 6.2a6.2 6.2 0 0 1-12.4 0 6.2 6.2 0 0 1 6.2-6.2zm0 2.22a3.99 3.99 0 0 0-3.97 3.97A3.99 3.99 0 0 0 12 15.92a3.99 3.99 0 0 0 3.97-3.97A3.99 3.99 0 0 0 12 7.98zm6.44-3.77a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8z" />
  </svg>
);

const TikTok = ({ size = 24 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 30 30"
    fill="currentColor"
  >
    <path d="M24,4H6C4.895,4,4,4.895,4,6v18c0,1.105,0.895,2,2,2h18c1.105,0,2-0.895,2-2V6C26,4.895,25.104,4,24,4z M22.689,13.474 c-0.13,0.012-0.261,0.02-0.393,0.02c-1.495,0-2.809-0.768-3.574-1.931c0,3.049,0,6.519,0,6.577c0,2.685-2.177,4.861-4.861,4.861 C11.177,23,9,20.823,9,18.139c0-2.685,2.177-4.861,4.861-4.861c0.102,0,0.201,0.009,0.3,0.015v2.396c-0.1-0.012-0.197-0.03-0.3-0.03 c-1.37,0-2.481,1.111-2.481,2.481s1.11,2.481,2.481,2.481c1.371,0,2.581-1.08,2.581-2.45c0-0.055,0.024-11.17,0.024-11.17h2.289 c0.215,2.047,1.868,3.663,3.934,3.811V13.474z" />
  </svg>
);
