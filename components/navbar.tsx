"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const toggleNavbar = () => {
    setIsOpen((prev) => !prev);
  };

  const handleMouseEnter = () => {
    setDropdownVisible(true);
  };

  const handleMouseLeave = () => {
    setDropdownVisible(false);
  };

  return (
    <nav className="bg-[#e7f6f1] w-full relative z-50 text-[#163632]">
        <div className="relative w-full aspect-[4/1] overflow-hidden bg-[#d7efe8]">
          <Image
            src="/Banner.jpg"
            alt="中國基督教播道會雅博堂"
            fill
            priority
            sizes="100vw"
            className="object-contain"
          />
        </div>
        <div className="px-4 py-3 mx-auto flex justify-center">
          <div className="flex items-center w-full relative">
            <button
              className="md:hidden absolute right-4 top-4 p-2"
              onClick={toggleNavbar}
              aria-label="Toggle Menu"
            >
              {isOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>

            <ul
              className={`flex flex-col md:flex-row font-medium mt-0 space-y-2 md:space-y-0 md:space-x-4 rtl:space-x-reverse text-sm w-full justify-between ${
                isOpen ? "block" : "hidden md:flex"
              }`}
              id="navbar-menu"
            >
              {[
                { href: "/", text: "主頁" },
                { href: "/sermons", text: "講道重溫" },
                { href: "/about", text: "關於教會" },
                { href: "/this-week-sermon", text: "本週講道" },
                { href: "/donate", text: "奉獻" },
              ].map((item) => (
                <li className="flex-1" key={item.text}>
                  <Link href={item.href} passHref>
                    <button className="w-full text-[#163632] hover:text-[#1f6f66] hover:underline hover:decoration-[#9a7040] hover:decoration-2 hover:underline-offset-4 transition-colors duration-200 font-medium tracking-wide py-2 px-4 text-center">
                      {item.text}
                    </button>
                  </Link>
                </li>
              ))}

              <li
                className="flex-1 relative"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <button className="w-full text-[#163632] hover:text-[#1f6f66] hover:underline hover:decoration-[#9a7040] hover:decoration-2 hover:underline-offset-4 transition-colors duration-200 font-medium tracking-wide py-2 px-4 flex items-center justify-center">
                  資源下載
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {dropdownVisible && (
                  <ul className="absolute bg-white shadow-lg rounded-md mt-1 w-40 z-10 left-1/2 transform -translate-x-1/2 border border-[#c3e7de]">
                    {[
                      { href: "/resources/newsletter", text: "電子週刊" },
                      { href: "/resources/annual-report", text: "年報" },
                    ].map((subItem) => (
                      <li key={subItem.text}>
                        <Link href={subItem.href} passHref>
                          <button className="w-full text-[#163632] hover:bg-[#e7f6f1] hover:text-[#1f6f66] transition-colors duration-200 font-normal tracking-normal py-2 px-4 text-sm text-center">
                            {subItem.text}
                          </button>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            </ul>
          </div>
        </div>
      </nav>
  );
}
