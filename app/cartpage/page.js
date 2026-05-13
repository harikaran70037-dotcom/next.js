"use client";

import { useSelector, useDispatch } from "react-redux";

import { removeFromCart,updateQuantity}from "../../redux/features/counterSlice";

export default function CartPage() {

  const cartProducts =
    useSelector(
      (state) => state.cart.cartItems
    ) || [];

  const dispatch = useDispatch();

  return (
    <div className="container">

      <h1 className="title">
        Cart Page
      </h1>

      <h2>
        Total Products:
        {cartProducts.length}
      </h2>

      <div className="grid">

        {cartProducts.map((item) => (

          <div
            className="card"
            key={item.id}
          >

            <img
              src={item.img}
              alt={item.name}
              width="220"
            />

            <h3>{item.name}</h3>

            <p className="price">
              ₹ {item.price}
            </p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
                justifyContent: "center",
              }}
            >

              <button
                onClick={() =>
                  dispatch(
                    updateQuantity({
                      id: item.id,
                      change: -1,
                    })
                  )
                }
              >
                -
              </button>

              <span>
                {item.quantity}
              </span>

              <button
                onClick={() =>
                  dispatch(
                    updateQuantity({
                      id: item.id,
                      change: 1,
                    })
                  )
                }
              >
                +
              </button>

            </div>

            <br />

            <button
              onClick={() =>
                dispatch(
                  removeFromCart(item)
                )
              }
            >
              Remove
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}