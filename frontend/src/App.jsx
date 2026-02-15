import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Registration from "./pages/Registration";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import TextInput from "./pages/TextInput";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Profile from "./pages/Profile";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState("");

  const handleLoginSuccess = (userData, authToken) => {
    setIsLoggedIn(true);
    setUser(userData);
    setToken(authToken);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setToken(null);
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
        <Route path="/translate" exact element={<Dashboard />} />
        <Route path="/input-text" exact element={<TextInput token={token} />} />
        <Route path="/profile" exact element={<Profile token={token} />} />

        {/* For any unset paths, show landing page by default (can be changed after) */}
        <Route path="*" element={<Landing />} />
      </Routes>
      <Footer isLoggedIn={isLoggedIn}/>
    </>
  );
}

export default App;
