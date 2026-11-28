"use client";
import { useParams, useRouter } from "next/navigation";

const Page = () => {
    const params = useParams();
    const router = useRouter();

    const destinations = {
        paris: {
            name: "Paris",
            country: "France",
            img: "paris.jpg",
            description: "Paris is one of the most beautiful cities in the world. It is famous for the Eiffel Tower, amazing architecture, art, culture and romantic atmosphere. Millions of tourists visit Paris every year."
        },

        tokyo: {
            name: "Tokyo",
            country: "Japan",
            img: "tokyo.jpg",
            description: "Tokyo is a beautiful and modern city in Japan. It is famous for advanced technology, delicious food, beautiful temples and amazing culture. It offers a wonderful travel experience."
        },

        york: {
            name: "New York",
            country: "USA",
            img: "york.jpg",
            description: "New York is one of the most famous cities in the USA. It is known for its beautiful skyline, Times Square, Statue of Liberty and exciting city life."
        }
    };

    const place = destinations[params.city?.toLowerCase()];

    if (!place) {
        return (
            <div className="not-found">
                <h1>Destination Not Found! 😕</h1>
                <button onClick={() => router.push("/destination")}>Go Back</button>
            </div>
        );
    }

    return (
        <div className="details">
            <div className="details-card">
                <div className="details-image">
                    <img src={`/${place.img}`} alt={place.name} />
                </div>

                <div className="details-content">
                    <span className="details-tag">EXPLORE THE WORLD</span>
                    <h1>{place.name}</h1>
                    <h3>📍 {place.country}</h3>
                    <p>{place.description}</p>
                    <button onClick={() => router.push("/destination")}> ← Back to Destinations</button>
                </div>
            </div>
        </div>
    );
};

export default Page;