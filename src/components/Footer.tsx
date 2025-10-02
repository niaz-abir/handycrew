/* eslint-disable react/no-unescaped-entities */
"use client";
import React from "react";
import { FaFacebookSquare, FaInstagram, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true, amount: 0.3 }}
      className="mt-24 mr-4 pb-6 bg-[#1C5D99] shadow-md shadow-[#b1aa9c] "
    >
      <footer className="footer text-white p-10">
        {/* Company Intro */}
        <div>
          <h1 className="text-[25px] font-bold">"Powering Innovation,</h1>
          <h1 className="text-[25px] font-bold">
            Delivering Reliable Solutions"
          </h1>
          <button className="p-4 mt-4 pl-2 bg-gradient-to-r from-[#0e2f4d] to-[#0e2f4d] text-white border-none rounded-md text-[18px]  font-bold transition-all duration-300">
            <Link href="contact-us" className="pt-2">
              Let's Connect
            </Link>
          </button>
        </div>

        {/* Services Section */}
        <nav className="font-semibold text-[16px]">
          <h6 className="font-bold text-white text-[18px]">Our Services</h6>
          <a className="link link-hover text-white">Plumbing Repairs</a>
          <a className="link link-hover text-white">Electrical Fixes</a>
          <a className="link link-hover text-white">Carpentry & Woodwork</a>
          <a className="link link-hover text-white">Painting & Finishing</a>
          <a className="link link-hover text-white">Furniture Assembly</a>
          <a className="link link-hover text-white">Appliance Installation</a>
        </nav>

        {/* Company Section */}
        <nav className="font-semibold text-[16px] text-white">
          <h6 className="font-bold text-white text-[18px]">Company</h6>
          <a className="link link-hover">About Us</a>
          <a className="link link-hover">works</a>
          <a className="link link-hover">Contact</a>
        </nav>

        {/* Contact Section */}
        <nav>
          <h6 className="font-semibold text-[16px]">Address</h6>
          <p className="text-[18px]">221B Baker Street,</p>
          <p className="text-[18px]">
            Marylebone, London NW1 6XE, United Kingdom
          </p>
          <h6 className="font-semibold text-[16px] pt-2">Phone:</h6>
          <p className="text-[18px]">+1 (425) 468-993</p>
          <h6 className="font-semibold text-[16px] pt-2">Email:</h6>
          <p className="text-[18px]">support@handycrew55.com</p>
        </nav>
      </footer>

      {/* Bottom Bar */}
      <div className="flex justify-between p-2 mt-4">
        <div>
          <h4 className="text-white">© 2024 Handycrew. All Rights Reserved.</h4>
        </div>
      </div>
    </motion.div>
  );
};

export default Footer;
