import React from "react";
import "./PropertyCard.css";
import { truncate } from "lodash";
import { useNavigate } from "react-router-dom";
import Heart from "../Heart/Heart";

// USD → INR conversion
const USD_TO_INR = 83;

// fallback place names
const PLACE_NAMES = [
  "Delhi Residency",
  "Mumbai Apartments",
  "Bangalore Heights",
  "Pune City Homes",
  "Hyderabad Villas",
  "Chennai Residency",
  "Noida Premium Flats",
  "Gurgaon Luxury Homes",
];

const PropertyCard = ({ card, index = 0 }) => {
  const navigate = useNavigate();

  // 💰 Price conversion
  const priceInRupees = Math.round((card?.price || 2000) * USD_TO_INR);

  // 📍 Clean title
  const cleanTitle =
    card?.title && card.title.length > 3
      ? card.title
      : PLACE_NAMES[index % PLACE_NAMES.length];

  return (
    <div
      className="r-card"
      onClick={() => navigate(`/properties/${card?.id}`)}
    >
      <Heart id={card?.id} />

      {/* 🖼️ IMAGE — FIXED */}
      <div className="r-card-image">
        <img
          src={`https://picsum.photos/400/300?random=${card?.id}`}
          alt="residency"
        />
      </div>

      {/* 💰 Price */}
      <span className="secondaryText r-price">
        <span style={{ color: "orange" }}>₹</span>
        <span>{priceInRupees.toLocaleString("en-IN")}</span>
      </span>

      {/* 📍 Title */}
      <span className="primaryText">
        {truncate(cleanTitle, { length: 22 })}
      </span>

      {/* 📝 Description */}
      <span className="secondaryText">
        {truncate(
          card?.description ||
            "Spacious property with modern amenities in prime location",
          { length: 80 }
        )}
      </span>
    </div>
  );
};

export default PropertyCard;
