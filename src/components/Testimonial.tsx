/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";

const testimonials = [
  {
    id: 1,
    name: "John Doe",
    role: "Homeowner",
    img: "https://t4.ftcdn.net/jpg/03/96/16/79/360_F_396167959_aAhZiGlJoeXOBHivMvaO0Aloxvhg3eVT.jpg",
    feedback:
      "The handyman fixed my kitchen sink quickly and professionally. Highly recommended service.Great service! They painted my living room and fixed small cracks — it looks brand new now.",
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Restaurant Owner",
    img: "https://t4.ftcdn.net/jpg/03/96/16/79/360_F_396167959_aAhZiGlJoeXOBHivMvaO0Aloxvhg3eVT.jpg",
    feedback:
      "Excellent work! They repaired the electrical wiring in no time. Reliable and skilled team.Great service! They painted my living room and fixed small cracks — it looks brand new now.",
  },
  {
    id: 3,
    name: "Michael Brown",
    role: "Landlord",
    img: "https://t4.ftcdn.net/jpg/03/96/16/79/360_F_396167959_aAhZiGlJoeXOBHivMvaO0Aloxvhg3eVT.jpg",
    feedback:
      "Very professional service. They handled multiple repair tasks in my apartment building.Great service! They painted my living room and fixed small cracks — it looks brand new now.",
  },
  {
    id: 4,
    name: "Emily Johnson",
    role: "Designer",
    img: "https://t4.ftcdn.net/jpg/03/96/16/79/360_F_396167959_aAhZiGlJoeXOBHivMvaO0Aloxvhg3eVT.jpg",
    feedback:
      "I loved how quickly they painted and fixed small issues in my studio. Amazing service.Great service! They painted my living room and fixed small cracks — it looks brand new now.",
  },
  {
    id: 5,
    name: "David Wilson",
    role: "Business Owner",
    img: "https://t4.ftcdn.net/jpg/03/96/16/79/360_F_396167959_aAhZiGlJoeXOBHivMvaO0Aloxvhg3eVT.jpg",
    feedback:
      "The handyman team is my go-to for all repairs. Always on time and efficient.Great service! They painted my living room and fixed small cracks — it looks brand new now.",
  },
  {
    id: 6,
    name: "Sophia Lee",
    role: "Property Manager",
    img: "https://t4.ftcdn.net/jpg/03/96/16/79/360_F_396167959_aAhZiGlJoeXOBHivMvaO0Aloxvhg3eVT.jpg",
    feedback:
      "From plumbing to electrical fixes, they did everything perfectly. Super trustworthy.Great service! They painted my living room and fixed small cracks — it looks brand new now.",
  },
];

const Testimonials = () => {
  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <h1 className="text-4xl font-bold title-font text-[#336da3] mb-4 text-center">
          What Users Are Saying
        </h1>
        <p className="text-[18px] text-black text-center  mb-12">
          Hear from tools that have successfully listed on our platform
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gray-100 p-8 rounded shadow-md hover:shadow-lg transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                className="block w-5 h-5 text-gray-400 mb-4"
                viewBox="0 0 975.036 975.036"
              >
                <path d="M925.036 57.197h-304c-27.6 0-50 22.4-50 50v304c0 27.601 22.4 50 50 50h145.5c-1.9 79.601-20.4 143.3-55.4 191.2-27.6 37.8-69.399 69.1-125.3 93.8-25.7 11.3-36.8 41.7-24.8 67.101l36 76c11.6 24.399 40.3 35.1 65.1 24.399 66.2-28.6 122.101-64.8 167.7-108.8 55.601-53.7 93.7-114.3 114.3-181.9 20.601-67.6 30.9-159.8 30.9-276.8v-239c0-27.599-22.401-50-50-50zM106.036 913.497c65.4-28.5 121-64.699 166.9-108.6 56.1-53.7 94.4-114.1 115-181.2 20.6-67.1 30.899-159.6 30.899-277.5v-239c0-27.6-22.399-50-50-50h-304c-27.6 0-50 22.4-50 50v304c0 27.601 22.4 50 50 50h145.5c-1.9 79.601-20.4 143.3-55.4 191.2-27.6 37.8-69.4 69.1-125.3 93.8-25.7 11.3-36.8 41.7-24.8 67.101l35.9 75.8c11.601 24.399 40.501 35.2 65.301 24.399z"></path>
              </svg>
              <p className="leading-relaxed mb-6">{testimonial.feedback}</p>
              <div className="inline-flex items-center">
                <img
                  alt={testimonial.name}
                  src={testimonial.img}
                  className="w-12 h-12 rounded-full flex-shrink-0 object-cover object-center"
                />
                <span className="flex-grow flex flex-col pl-4">
                  <span className="title-font font-medium text-gray-900">
                    {testimonial.name}
                  </span>
                  <span className="text-gray-500 text-sm">
                    {testimonial.role}
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
