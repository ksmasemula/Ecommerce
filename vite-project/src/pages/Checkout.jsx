import React from 'react'
import { Link } from "react-router-dom";

const Checkout = () => {
  return (
    <div>
      <h1>Checkout Page</h1>
      <Link to="/Payment">
        <button className="mt-4 w-30 bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition">
            Proceed to Payment
        </button>
      </Link>
    </div>
  )
}

export default Checkout

