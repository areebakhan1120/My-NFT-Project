import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { useRef } from "react";
import { NextArrow, PrevArrow } from "./Arrows";
import "./HotCollections.css";

const Carousel = ({ items, renderItem, slidesToShow = 4 }) => {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
    arrows: true,
    nextArrow: <NextArrow sliderRef={sliderRef} />,
    prevArrow: <PrevArrow sliderRef={sliderRef} />,
  };

  return (
    <Slider {...settings} ref={sliderRef}>
      {items.map((item,index) => (
        <div key={item.id || item.nftId || index}>
          {renderItem(item)}
        </div>
      ))}
    </Slider>
  );
};

export default Carousel;
