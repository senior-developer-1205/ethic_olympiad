import React from "react";
import logoHero from "@/public/images/hero.b7c784c0.png";
import logo from "@/public/images/logo1.png";
import logo3 from "@/public/images/logo1.png";
import Image from "next/image";
import Link from "next/link";
import { getCookie, getCookies } from "cookies-next";

const Home: React.FC = () => {
  return (
    <div className="w-full flex gap-[32px] px-[32px] items-center my-auto overflow-hidden">
      <div className="w-8/12 flex justify-center">
        <Image className="w-7/12 opacity-[0.5]" src={logo3} alt="hero" />
      </div>
      <div className="w-4/12 flex flex-col gap-[32px]">
        <Link href="/management/events">
          <button className="w-full blue text-[32px] p-[16px]">
            Your events
          </button>
        </Link>
        <Link href="/management/cases">
          <button className="w-full blue text-[32px] p-[16px]">
            Your Cases
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
