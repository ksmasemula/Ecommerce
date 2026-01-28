import { useState } from "react";
import { useDispatch } from "react-redux";
import { savePaymentMethod } from "../store/checkoutSlice";//

const Payment = () => {
  const dispatch = useDispatch();
  const [payment, setPayment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(payment));
    alert("Order placed successfully 🎉");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Payment Method</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <label className="flex items-center gap-2">
          <input type="radio" name="payment" value="Card" onChange={(e) => setPayment(e.target.value)} required />
          Credit / Debit Card
        </label>

        <label className="flex items-center gap-2">
          <input type="radio" name="payment" value="Cash" onChange={(e) => setPayment(e.target.value)} />
          Cash on Delivery
        </label>

        <label className="flex items-center gap-2">
          <input type="radio" name="payment" value="EFT" onChange={(e) => setPayment(e.target.value)} />
          EFT
        </label>

        <button className="w-full bg-green-600 text-white p-2 rounded">
          Place Order
        </button>
      </form>
    </div>
  );
};

export default Payment; 

// import React from 'react'
// import { Link } from "react-router-dom";

// const Payment = () => {
//   return (
//     <div>
//       <h1>payment page</h1>
//       <Link to="/address"><button className="mt-4 w-30 bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition">
//             Go to Address page
//         </button></Link>
//     </div>
//   )
// }

// export default Payment
