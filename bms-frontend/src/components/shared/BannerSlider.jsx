import Slider from "react-slick";
import { banners } from "../../utils/constants";

const BannerSlider = () => {
  const settings = {
    arrows: true,
    autoplay: true,
    autoscroll: true,
    autoplaySpeed: 3000,
    centerMode: true,
    centerPadding: "400px",
    dots: true,
    infinite: true,
    responsive: [
      {
        breakpoint: 1536,
        settings: {
          centerPadding: "240px",
        },
      },
      {
        breakpoint: 1024,
        settings: {
          centerPadding: "120px",
        },
      },
      {
        breakpoint: 640,
        settings: {
          centerMode: false,
          centerPadding: "0",
        },
      },
    ],
    slidesToShow: 1,
    speed: 800,
  };

  return (
    <section className="w-full bg-white py-6" aria-label="Featured banners">
      <div className="mx-auto max-w-screen-2xl px-4">
        <Slider {...settings}>
          {banners.map((banner, index) => (
            <div key={banner} className="px-2">
              <img
                src={banner}
                alt={`Featured banner ${index + 1}`}
                className="h-[180px] w-full rounded-xl object-cover sm:h-[260px] lg:h-[360px]"
              />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default BannerSlider;
