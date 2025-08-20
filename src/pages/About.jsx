import { useState } from "react";

export default function About() {
  const sections = [
    {
      id: 1,
      title: "Who We Are",
      text: "We are a passionate team dedicated to delivering the best digital solutions to our clients. Our team focuses on creativity, technology, and strategy to bring impactful results for businesses across industries.",
      image: "https://picsum.photos/600/400?random=1",
    },
    {
      id: 2,
      title: "Our Mission",
      text: "Our mission is to empower businesses through innovative web and mobile applications. We strive to transform ideas into scalable, user-friendly, and result-oriented digital experiences.",
      image: "https://picsum.photos/600/400?random=2",
    },
    {
      id: 3,
      title: "Our Vision",
      text: "We aim to be a global leader in technology services, helping clients succeed in the digital world by embracing the latest technologies and delivering tailored solutions.",
      image: "https://picsum.photos/600/400?random=3",
    },
    {
      id: 4,
      title: "Our Values",
      text: "Integrity, innovation, and excellence are the core values that guide our work every day. We believe in building long-term partnerships through trust and transparency.",
      image: "https://picsum.photos/600/400?random=4",
    },
    {
      id: 5,
      title: "Our Team",
      text: "Our team consists of skilled professionals who work collaboratively to achieve goals. Each member brings unique expertise and passion, making us stronger together.",
      image: "https://picsum.photos/600/400?random=5",
    },
    {
      id: 6,
      title: "Why Choose Us",
      text: "We deliver high-quality services with a focus on customer satisfaction and long-term success. By combining creativity, technology, and strategy, we create solutions that drive growth.",
      image: "https://picsum.photos/600/400?random=6",
    },
  ];

  const [expanded, setExpanded] = useState({});

  const toggleReadMore = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-gray-50 py-12">
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">
        About Us
      </h1>

      <div className="max-w-6xl mx-auto space-y-16">
        {sections.map((section, index) => (
          <div
            key={section.id}
            className={`flex flex-col md:flex-row items-center gap-8 ${
              index % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* Image */}
            <div className="w-full md:w-1/2">
              <img
                src={section.image}
                alt={section.title}
                className="rounded-2xl shadow-lg w-full h-80 object-cover"
              />
            </div>

            {/* Text */}
            <div className="w-full md:w-1/2">
              <h2 className="text-2xl font-semibold mb-4 text-gray-700">
                {section.title}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {expanded[section.id]
                  ? section.text
                  : section.text.substring(0, 100) + "..."}
              </p>
              <button
                onClick={() => toggleReadMore(section.id)}
                className="mt-3 text-blue-600 hover:underline"
              >
                {expanded[section.id] ? "Read Less" : "Read More"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
