"use client";


import { useDispatch } from "react-redux";

import { addToCart } from "@/redux/features/counterSlice";

export default function Products() {

  const dispatch = useDispatch();

  const products = [
    {
      id: 1,
      name: "Smart LED TV",
      price: 45000,
      img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1"
    },
    {
      id: 2,
      name: "Washing Machine",
      price: 30000,
      img: "https://static.godrejenterprises.com/Cue_Card1_Aipowered_f10d22e0b6.jpg"
    },
    {
      id: 3,
      name: "Refrigerator",
      price: 28000,
      img: "https://images.samsung.com/is/image/samsung/p6pim/in/rt45hg6a22s8hl/energylabel/in-energylabel-product-rt45hg6a22s8hl-550816946?$1164_776_PNG$"
    },
    {
      id: 4,
      name: "Air Conditioner",
      price: 52000,
      img: "https://image.made-in-china.com/202f0j00oslkqDctfbbK/Amaz-Split-AC-Cool-1-5-Ton-2-Ton-Air-Conditioner-for-Home-Use-Office-Use-High-Quality-Airflow-with-Low-Price-Wall-Split-Air-Conditioner.webp"
    }
  ];

  return (
    <div className="container">

      <h1 className="title">
        Home Appliances Products
      </h1>

      <div className="grid">

        {products.map((item) => (

          <div
            className="card"
            key={item.id}
          >

            <img
              src={item.img}
              alt={item.name}
              width="250"
            />

            <h3>{item.name}</h3>

            <p className="price">
              ₹ {item.price.toLocaleString()}
            </p>

            <button
              onClick={() =>
                dispatch(addToCart(item))
              }
            >
              Add to Cart
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}