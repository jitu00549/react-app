import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-4 mt-10 text-center">
      <p>© {new Date().getFullYear()} My Website. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;
