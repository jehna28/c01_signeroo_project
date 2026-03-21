import { useState } from "react";
import { Route, Routes, useNavigate, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Registration from "./pages/Registration";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import TextInput from "./pages/TextInput";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Profile from "./pages/Profile";
import GuestUser from "./pages/GuestUser";
import SavedTranslations from "./pages/SavedTranslations";
import Translation from "./pages/Translation";
import Record from "./pages/Record";
import Support from "./pages/Support";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");

  const navigate = useNavigate();
  const location = useLocation();

  const handleLoginSuccess = (userData, authToken) => {
    setIsLoggedIn(true);
    setUser(userData);
    setToken(authToken);
    localStorage.setItem("token", authToken);
    localStorage.setItem("user", JSON.stringify(userData));
    navigate("/translate");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <Header isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
      <Routes>
        <Route path="/landing" exact element={<Landing />} />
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
        <Route path="/translate" exact element={<Dashboard />} />
        <Route
          path="/translation"
          element={<Translation isLoggedIn={isLoggedIn} />}
        />
        <Route path="/input-text" exact element={<TextInput token={token} generatedMsg={location.state?.transcript || ""}  />} />
        <Route path="/profile" exact element={<Profile token={token} />} />
        <Route path="/demo" exact element={<GuestUser />} />
        <Route path="/saved-translations" exact element={<SavedTranslations token={token} />} />
        <Route path="/record" exact element={<Record />} />
        <Route path="/support" exact element={<Support />} />
        {/* For any unset paths, show landing page by default (can be changed after) */}
        <Route path="*" element={<Landing />} />
      </Routes>
      <Footer isLoggedIn={isLoggedIn} />
    </>
  );
}

export default App;
