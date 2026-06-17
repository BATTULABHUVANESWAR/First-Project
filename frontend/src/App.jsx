import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";

import DonorRegister from "./pages/DonorRegister";
import ReceiverRegister from "./pages/ReceiverRegister";
import AddDonation from "./pages/AddDonation";
import Donations from "./pages/Donations";
import FoodDetails from "./pages/FoodDetails";
function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/donor-register" element={<DonorRegister />} />
        <Route path="/receiver-register" element={<ReceiverRegister />} />
        <Route path="/add-donation" element={<AddDonation />} />
        <Route path="/donations" element={<Donations />} />
        <Route path="/donations/:id" element={<FoodDetails />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
