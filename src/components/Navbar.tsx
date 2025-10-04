"use client";
import React, { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import { AiOutlineMenuFold } from "react-icons/ai";
import { FaHouseSignal } from "react-icons/fa6";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleScroll = () => {
    if (window.scrollY > 100) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="bg-[#ffffff] shadow-md shadow-[#9cb3ca] ml-0 lg:ml-2 mr-0 lg:mr-2 rounded-sm relative z-50">
      {/* Top Info Bar */}
      <nav className="mt-2 flex justify-center bg-[#1C5D99]">
        <div className="max-w-8xl flex flex-wrap items-center justify-between mx-auto p-4">
          <ul className="font-medium flex flex-col mr-2 lg:mr-8 p-4 md:p-0 mt-4 rounded-lg md:flex-row md:space-x-8 md:mt-0 md:border-0 text-white">
            <li className="hidden lg:block py-2 px-3 text-[16px]">
              Address: 37576 N High St. Columbus, OH 3214
            </li>
            <li className="hidden lg:block py-2 px-3 text-[16px]">
              Hours: Mon-Fri 8am-5pm
            </li>
            <li>
              <a
                href="/#faq"
                className="block py-2 px-3 text-[16px] lg:w-full rounded"
              >
                Call us today! (614) 263-2479
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Main Navbar */}
      <nav className="mt-2 h-20 relative">
        <div className="max-w-8xl flex flex-wrap items-center justify-between mx-auto p-4">
          {/* Logo */}
          <Link href="/">
            <h1 className="font-bold text-2xl lg:text-4xl ml-2 lg:ml-8 flex gap-2 text-[#1C5D99] p-2">
              <FaHouseSignal />
              HANDYCREW
            </h1>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center rounded-lg md:hidden text-[24px] focus:outline-none"
            aria-controls="navbar-default"
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Open main menu</span>
            <AiOutlineMenuFold size={40} />
          </button>

          {/* Menu Items */}
          <div
            className={`${
              isMenuOpen ? "block" : "hidden"
            } absolute top-20 left-0 w-full bg-white shadow-md z-50 md:static md:block md:w-auto`}
            id="navbar-default"
          >
            <ul className="font-medium flex flex-col lg:mr-14 mr-2 p-4 md:p-0 mt-2 rounded-lg md:flex-row md:space-x-8 md:mt-0 md:border-0 text-black">
              <li>
                <a
                  href="/#activities"
                  className="block py-2 px-3 text-[20px] text-black rounded"
                >
                  Activities
                </a>
              </li>
              <li>
                <a
                  href="/#Review"
                  className="block py-2 px-3 text-[20px] text-black rounded"
                >
                  Review
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  className="block py-2 px-3 text-[20px] text-black rounded"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="/#contact-us"
                  className="block py-2 px-3 text-[20px] text-black rounded"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* WhatsApp Floating Button */}
      {isScrolled && (
        <div className="fixed bottom-10 right-10 z-50">
          <a
            href="https://wa.me/+8801845672696"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full shadow-lg text-black"
          >
            <FaWhatsapp
              size={50}
              className="p-2 text-[#25D366] bg-[#23131c] rounded-md"
            />
          </a>
        </div>
      )}
    </div>
  );
};

export default Navbar;
