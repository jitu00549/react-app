import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Footer from "./pages/Footer";
import LogoSlider from "./pages/LogoSlider";

import Contact from "./pages/Contact";
import Services from "./components/Services";


import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function HomeWithSlider() {
  return (
    <div>
      {/* Fullscreen Slider Section */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        className="w-full h-screen"
      >
        <SwiperSlide>
          <img
            src="https://picsum.photos/id/1015/1920/1080"
            alt="Slide 1"
            className="w-full h-screen object-cover"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="https://picsum.photos/id/1016/1920/1080"
            alt="Slide 2"
            className="w-full h-screen object-cover"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="https://picsum.photos/id/1018/1920/1080"
            alt="Slide 3"
            className="w-full h-screen object-cover"
          />
        </SwiperSlide>
      </Swiper>

      {/* Home Page Content */}
      <div className="p-6">
        <Home />
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomeWithSlider />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services" element={<Services />} />

        <Route path="/services" element={<Services />} />
        <Route path="/services" element={<Services />} />

        <Route path="/contact" element={<Contact />} />
      </Routes>
       <LogoSlider />   
       <Footer/>
    </Router>
  );
}

export default App;
