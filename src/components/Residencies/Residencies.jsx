import React from "react";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import "swiper/css";
import "./Residencies.css";
import { sliderSettings } from "../../utils/common";
import PropertyCard from "../PropertyCard/PropertyCard";
import useProperties from "../../hooks/useProperties";
import { PuffLoader } from "react-spinners";

/* 🔥 REALISTIC TITLES & DESCRIPTIONS */
const PROPERTY_CONTENT = [
  {
    title: "Delhi Premium Residency",
    description: "Modern 2BHK apartment located in the heart of Delhi with excellent connectivity and amenities.",
  },
  {
    title: "Mumbai Sea View Apartment",
    description: "Luxury apartment with stunning sea view, premium interiors and 24x7 security.",
  },
  {
    title: "Bangalore Tech Park Homes",
    description: "Spacious homes near IT hubs, ideal for professionals and families.",
  },
  {
    title: "Pune City Heights",
    description: "Elegant residential project offering comfort, greenery and modern lifestyle.",
  },
  {
    title: "Hyderabad Luxury Villas",
    description: "Independent villas with premium design, clubhouse and peaceful surroundings.",
  },
  {
    title: "Noida Smart Residency",
    description: "Affordable smart homes with metro connectivity and top-class facilities.",
  },
  {
    title: "Gurgaon Corporate Living",
    description: "High-rise apartments near business districts with premium amenities.",
  },
  {
    title: "Chennai Coastal Homes",
    description: "Beautiful homes close to the coastline with serene environment.",
  },
];

const Residencies = () => {
  const { data, isError, isLoading } = useProperties();

  if (isError) {
    return (
      <div className="wrapper">
        <span>Error while fetching data</span>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="wrapper flexCenter" style={{ height: "60vh" }}>
        <PuffLoader color="#4066ff" />
      </div>
    );
  }

  return (
    <div id="residencies" className="r-wrapper">
      <div className="paddings innerWidth r-container">
        <div className="flexColStart r-head">
          <span className="orangeText">Best Choices</span>
          <span className="primaryText">Popular Residencies</span>
        </div>

        <Swiper {...sliderSettings}>
          <SlideNextButton />

          {data.slice(0, 8).map((card, i) => (
            <SwiperSlide key={i}>
              <PropertyCard
                card={{
                  ...card,
                  title: PROPERTY_CONTENT[i]?.title,
                  description: PROPERTY_CONTENT[i]?.description,
                }}
                index={i}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Residencies;

const SlideNextButton = () => {
  const swiper = useSwiper();
  return (
    <div className="flexCenter r-buttons">
      <button onClick={() => swiper.slidePrev()} className="r-prevButton">
        &lt;
      </button>
      <button onClick={() => swiper.slideNext()} className="r-nextButton">
        &gt;
      </button>
    </div>
  );
};
