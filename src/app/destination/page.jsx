"use client"
import { useRouter } from "next/navigation";
import React from "react";

const page = () => {

    const router = useRouter()
  const destinations = [
    { name: "Paris", icon: "🗼", country: "France" },
    { name: "Tokyo", icon: "🏯", country: "Japan" },
    { name: "York", icon: "🌆", country: "USA" },
  ];

  return (
    <div className="destination">
      <div className="container">
        <span className="subtitle">EXPLORE THE WORLD</span>

        <h1>
          Choose Your <span>Destination</span>
        </h1>

        <p className="description">
          Discover beautiful places and make unforgettable memories.
        </p>

        <div className="card">
          {destinations.map((place, index) => (
            <div className="card" key={index} onClick={() => router.push(`/destination/${place.name.toLowerCase()}`)}>
              <span className="icon">{place.icon}</span>

              <div className="info">
                <h2>{place.name}</h2>
                <p>{place.country}</p>
              </div>

              <span className="arrow">→</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default page;
