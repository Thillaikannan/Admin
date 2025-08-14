"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import goLogo from "../../assets/Black Primary Logo.png";
import { usePathname, useRouter } from "next/navigation";

export default function LandingPage() {
  const [active, setActive] = useState("register");
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="h-screen flex flex-col font-custom" style={{ background: "#00b262" }}>
      <div className="flex justify-between items-center px-8 py-4">
        <div>
          <h1 className="font-bold text-lg" style={{ color: "#ffd600" }}>
            Agency Admin Portal
          </h1>
          <p className="text-white text-sm">
            Your central hub for managing your travel agency’s day-to-day tasks.
          </p>
        </div>
        <div className="flex justify-end gap-2 p-4">
          <button
            onClick={() => {
              router.push("/register");
              setActive("register");
            }}
            className={`px-4 py-2 rounded background: pathname === "/register" ? "yellow" : "gray" ${
              active === "register"
                ? "text-black bg-[#ffd600]"
                : "bg-green-800 text-white"
            }`}
          >
            REGISTER
          </button>
          <button
            onClick={() => {
              router.push("/login");
              setActive("login");
            }}
            className={`px-4 py-2 rounded background: pathname === "/register" ? "yellow" : "gray" ${
              active === "login"
                ? "text-black bg-[#ffd600]"
                : "bg-green-800 text-white"
            }`}
          >
            LOGIN
          </button>
        </div>
      </div>
      <div className="flex-0 flex flex-col justify-center items-center text-white">
        <div className="w-full max-w-[600px] flex justify-center items-center">
            <Image
              src={goLogo}
              alt="Go Logo"
              width={700} // whatever width (px) works for your design
              height={400} // whatever height (px) keeps desired aspect ratio
              style={{ objectFit: "contain" }}
              priority
              sizes="(max-width: 700px) 100vw, 700px"
            />
        </div>
      </div>
    </div>
  );
}
