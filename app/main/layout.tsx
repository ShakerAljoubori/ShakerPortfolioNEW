import React, { ReactNode } from "react";
import { Roboto } from "next/font/google";

const roboto = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
  display: "swap",
});

interface LayoutProps {
  children: ReactNode;
}

export default function layout({ children }: LayoutProps) {
  return (
    <div className={`bg-[#23243b] h-screen ${roboto.className}`}>
      <div className=" bg-[#1f2334] text-white font-bold">
        <div className="px-60 flex justify-between items-center">
          <p className="text-[#a84248] font-bold text-2xl my-5">
            Shaker's Portfolio
          </p>

          <div className="flex gap-x-10 text-[17px]">
            <a href="/main/home">
              <p className="hover:scale-125 duration-250 hover:text-[#a84248]">
                Home
              </p>
            </a>
            <a href="/main/services">
              <p className="hover:scale-125 duration-250 hover:text-[#a84248]">
                Services
              </p>
            </a>
            <a href="/main/about">
              <p className="hover:scale-125 duration-250 hover:text-[#a84248]">
                About
              </p>
            </a>
            <a href="/main/skills">
              <p className="hover:scale-125 duration-250 hover:text-[#a84248]">
                Skills
              </p>
            </a>
            <a href="/main/portfolio">
              <p className="hover:scale-125 duration-250 hover:text-[#a84248]">
                Portfolio
              </p>
            </a>
            <a href="/main/contact">
              <p className="hover:scale-125 duration-250 hover:text-[#a84248]">
                Contact
              </p>
            </a>
          </div>
        </div>
      </div>

      {children}
    </div>
  );
}
