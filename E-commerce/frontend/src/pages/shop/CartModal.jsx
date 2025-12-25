import React from "react";
import OrderSummery from "./OrderSummery";
import { useDispatch } from "react-redux";
import { removeFromCart, updateQuantity } from "../../redux/features/cart/cartSlice";

const CartModal = ({ products, isOpen, onClose }) => {
  const dispatch = useDispatch();
  

  const handleQuantity = (type, id) => {
    const payload = { type, id };
    dispatch(updateQuantity(payload));
  };

  const handleRemove = (e, id) => {
    e.preventDefault();
    dispatch(removeFromCart({ id })); // ✅ Make sure your reducer expects an object with id
  };

  return (
    <div
      className={`fixed z-[1000] inset-0 bg-black bg-opacity-50 transition-opacity duration-300 ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={onClose} // ✅ Close modal when clicking backdrop
    >
      <div
        className={`fixed right-0 top-0 md:w-1/3 w-full bg-white h-full overflow-y-auto transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()} // ✅ Prevent closing when clicking inside modal
      >
        <div className="p-4 mt-4">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xl font-semibold">Your Cart</h4>
            <button
              onClick={onClose} // ✅ Proper call to close function
              className="text-gray-600 hover:text-gray-900"
            >
              <i className="ri-close-line text-xl"></i> {/* Optional: Use a close icon */}
            </button>
          </div>
        </div>

        {/* Cart Items */}
        <div className="cart-item px-4">
          {products.length === 0 ? (
            <div className="text-center py-4 text-gray-500">Your cart is empty</div>
          ) : (
            products.map((item, index) => (
              <div
                key={index}
                className="flex flex-col md:flex-row md:items-center md:justify-between shadow-md md:p-5 p-2 mb-4"
              >
                <div className="flex items-center">
                  <img
                    className="w-16 h-16 object-cover rounded mr-4"
                    src={item.image}
                    alt={item.name}
                  />
                  <div>
                    <h5 className="text-lg font-medium">{item.name}</h5>
                    <p className="text-gray-600 text-sm">
                      ${Number(item.price).toFixed(2)}
                    </p>
                  </div>

                  <div className="flex flex-row md:justify-start justify-end items-center mt-2">
                    <button
                      onClick={() => handleQuantity("decrement", item.id)}
                      className="size-6 flex items-center justify-center px-1.5 rounded-full bg-gray-200 text-gray-700 hover:bg-primary hover:text-white ml-8"
                    >
                      -
                    </button>
                    <span className="px-2 text-center mx-1">{item.quantity}</span>
                    <button
                      onClick={() => handleQuantity("increment", item.id)}
                      className="size-6 flex items-center justify-center px-1.5 rounded-full bg-gray-200 text-gray-700 hover:bg-primary hover:text-white"
                    >
                      +
                    </button>

                    <div className="ml-5">
                      <button
                        onClick={(e) => handleRemove(e, item.id)}
                        className="text-red-500 hover:text-red-800 mr-4"
                      >
                        remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Order Summary */}
        {products.length > 0 && <OrderSummery />}
      </div>
    </div>
  );
};

export default CartModal;
