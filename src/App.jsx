import { BrowserRouter, Routes, Route } from "react-router";

import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import GuestRoute from "./components/GuestRoute";
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/products" element={<Products />} />

          <Route path="/login" element={<GuestRoute><Login/> </GuestRoute>
          }
          />
          
          <Route path ="Dashboard" element={<Dashboard/>}/>
          <Route path = "Orders" element={<Orders/>}/>
          <Route path = "Profile" element={<Profile/>}/>
          
        </Routes>

      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;