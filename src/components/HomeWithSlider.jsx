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