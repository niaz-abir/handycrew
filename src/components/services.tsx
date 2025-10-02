"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  RiBuilding2Line,
  RiHomeLine,
  RiLightbulbFlashLine,
  RiPaintBrushLine,
  RiToolsLine,
  RiTShirt2Line,
  RiWebhookLine,
} from "react-icons/ri";

const Services = () => {
  const services = [
    {
      icon: <RiHomeLine size={40} />,
      title: "General Handyman & Home Services",
      description:
        "Tackle those small jobs before they become big problems. From drywall repairs and door installs to plumbing and fixture upgrades, we take care of the details so your home stays in top shape.",
    },
    {
      icon: <RiLightbulbFlashLine size={40} />,
      title: "Kitchen & Bath Remodels",
      description:
        "Transform outdated kitchens and bathrooms into beautiful, functional spaces. Custom cabinetry, countertops, plumbing, and finishes—done with quality you’ll love for years to come.",
    },
    {
      icon: <RiPaintBrushLine size={40} />,
      title: "Tile Work & Flooring",
      description:
        "Refresh your home with new tile, luxury vinyl planks, or refinished wood floors. Durable, stylish, and installed to last.gutter cleaning, seasonal inspections, and winter prep.",
    },
    {
      icon: <RiBuilding2Line size={40} />,
      title: "Pergolas & Outdoor Living Spaces",
      description:
        "Upgrade your backyard with custom pergolas, patios, or outdoor structures—perfect for relaxing or entertaining. Built strong, built to impress with gutter cleaning, seasonal inspections.",
    },
    {
      icon: <RiToolsLine size={40} />,
      title: "Deck Building & Refinishing",
      description:
        "Bring new life to your deck with repairs, resurfacing, staining, or full rebuilds. Safe, sturdy, and ready for summer gatherings with gutter cleaning, seasonal inspections, and winter prep.",
    },
    {
      icon: <RiWebhookLine size={40} />,
      title: "Seasonal Home Maintenance",
      description:
        "Protect your home year-round with gutter cleaning, seasonal inspections, and winter prep. Prevent costly damage and keep everything running smoothly.",
    },
  ];

  return (
    <section className="py-16  text-white  relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b  to-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold md:text-4xl text-black">
            We Offer a Wide Variety of Services
          </h2>
          <p className="mt-3 text-black">
            From quick fixes to big upgrades, we handle it all—so you can enjoy
            your home without the stress of unfinished projects.
          </p>
          <div className="mt-4 border-b-2 border-gray-400 w-24 mx-auto"></div>
        </div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-[#336da3] backdrop-blur-sm border border-gray-600 rounded-lg shadow-lg p-6 flex flex-col items-center text-center transition-all duration-300"
            >
              <div className="text-white mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-300 text-lg mb-6">
                {service.description}
              </p>
              <button className="px-5 py-2 bg-gradient-to-r from-[#0e2f4d] to-[#0e2f4d] text-white font-semibold rounded-md hover:opacity-90 transition-all">
                Learn more
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
