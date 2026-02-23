import "./App.css";
import { Routes, Route } from "react-router-dom";
import Booking from "./components/Booking";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, Zoom } from "react-toastify";

function App() {
  return (
    <>
      {/* Toast */}
      <ToastContainer
        position="top-center"
        autoClose={3000}
        transition={Zoom}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />

      {/* Header */}
      <Navbar />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/booking"
          element={
            <Booking
              layout={{ rows: 8, seatsPerRow: 12, aislePosition: 5 }}
              seatTypes={{
                regular: { name: "Regular", price: 150, rows: [0, 1, 2] },
                premium: { name: "Premium", price: 250, rows: [3, 4, 5] },
                vip: { name: "Vip", price: 350, rows: [6, 7] },
              }}
              bookedSeats={["C2", "C4"]}
            />
          }
        />
      </Routes>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
