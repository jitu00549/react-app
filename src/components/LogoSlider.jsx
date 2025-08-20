import { useEffect, useRef } from "react";

export default function LogoSlider() {
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    let scrollAmount = 0;

    const scrollInterval = setInterval(() => {
      if (slider) {
        scrollAmount += 1;
        if (scrollAmount >= slider.scrollWidth / 2) {
          scrollAmount = 0;
          slider.scrollLeft = 0;
        } else {
          slider.scrollLeft = scrollAmount;
        }
      }
    }, 30); // speed (lower = faster)

    return () => clearInterval(scrollInterval);
  }, []);

  const logos = [
    "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
    "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg",
    "https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg",
    "https://upload.wikimedia.org/wikipedia/commons/2/27/PHP-logo.svg",
    "https://upload.wikimedia.org/wikipedia/commons/9/96/Sass_Logo_Color.svg",
    "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg",
  ];

  return (
    <div className="bg-white py-8">
      <h2 className="text-2xl font-semibold text-center mb-6 text-gray-700">
        Our Partners & Technologies
      </h2>
      <div
        ref={sliderRef}
        className="flex overflow-x-hidden whitespace-nowrap space-x-12 px-6"
      >
        {/* Duplicate logos for smooth infinite scroll */}
        {[...logos, ...logos].map((logo, index) => (
          <img
            key={index}
            src={logo}
            alt={`logo-${index}`}
            className="h-16 w-auto object-contain grayscale hover:grayscale-0 transition"
          />
        ))}
      </div>
    </div>
  );
}
