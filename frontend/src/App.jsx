import { useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Registration from "./pages/Registration";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import TextInput from "./pages/TextInput";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState("");
  const navigate = useNavigate();

  const handleLoginSuccess = (userData, authToken) => {
    setIsLoggedIn(true);
    setUser(userData);
    setToken(authToken);
    navigate("/dashboard");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setToken(null);
    navigate("/login");
  };

  return (
    <>
      <Header isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
      <Routes>
        <Route path="/landing" exact element={<Landing />} />

        {/* TODO: modify so it automatically goes to /translate when handleLoginSuccess is called */}
        {/* TODO: modify so it automatically goes to /login when logging out */}
        <Route
          path="/login"
          exact
          element={<Login onLoginSuccess={handleLoginSuccess} />}
        />
        <Route
          path="/registration"
          exact
          element={<Registration onRegistrationSuccess={handleLoginSuccess} />}
        />
        {/* TODO: modify so the dashboard and text input page are only shown when logged in */}
        <Route path="/dashboard" exact element={<Dashboard />} />
        <Route path="/input-text" exact element={<TextInput token={token} />} />

        {/* For any unset paths, show landing page by default (can be changed after) */}
        <Route path="*" element={<Landing />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
