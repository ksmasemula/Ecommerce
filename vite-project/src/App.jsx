import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home.jsx";
import ItemView from "./pages/ItemView.jsx";
import Bag from "./pages/Bag.jsx";
import Checkout from "./pages/Checkout.jsx";
import Payment from "./pages/payment.jsx";
import Address from "./pages/address.jsx";

function App() {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ItemView" element={<ItemView />} />
        <Route path="/Bag" element={<Bag />} />
        <Route path="/Checkout" element={<Checkout />} />
        <Route path="/Payment" element={<Payment />} />
        <Route path="/address" element={<Address />} />

      </Routes>
  );
}

export default App;

