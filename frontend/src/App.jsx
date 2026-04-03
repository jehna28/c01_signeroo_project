import { useState } from "react";
import {
  Route,
  Routes,
  useNavigate,
  useLocation,
  Navigate,
} from "react-router-dom";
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
import About from "./pages/About";
import ResetPassword from "./pages/ResetPassword";
import Contact from "./pages/Contact";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!localStorage.getItem("token"),
  );
  // eslint-disable-next-line no-unused-vars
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
    navigate("/login", { replace: true });
  };

  const protectedRoute = (page) => {
    if (!isLoggedIn) {
      return <Navigate to="/landing" replace={true} />;
    }
    return page;
  };

  // protecting paths that only guests can access (login and register)
  const guestRoute = (page) => {
    if (isLoggedIn) {
      return <Navigate to="/translate" replace={true} />;
    }
    return page;
  };

  return (
    <>
      {/* Unprotected paths (guests can access) */}
      <Header isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
      <Routes>
        <Route path="/landing" exact element={<Landing />} />
        <Route
          path="/login"
          exact
          element={guestRoute(<Login onLoginSuccess={handleLoginSuccess} />)}
        />
        <Route
          path="/registration"
          exact
          element={guestRoute(
            <Registration onRegistrationSuccess={handleLoginSuccess} />,
          )}
        />
        <Route path="/demo" exact element={<GuestUser />} />
        <Route path="/support" exact element={<Support />} />
        <Route path="/about" exact element={<About />} />
        <Route
          path="/translation"
          element={<Translation isLoggedIn={isLoggedIn} />}
        />
        <Route path="/contact" exact element={<Contact />} />
        {/* Protected paths (only accessible if logged in) */}
        <Route
          path="/translate"
          exact
          element={protectedRoute(<Dashboard />)}
        />
        <Route
          path="/saved-translations"
          exact
          element={protectedRoute(<SavedTranslations token={token} />)}
        />
        <Route
          path="/reset-password"
          exact
          element={protectedRoute(<ResetPassword token={token} />)}
        />
        <Route
          path="/input-text"
          exact
          element={protectedRoute(
            <TextInput
              token={token}
              generatedMsg={location.state?.transcript || ""}
            />,
          )}
        />
        <Route
          path="/profile"
          exact
          element={protectedRoute(<Profile token={token} />)}
        />
        <Route path="/record" exact element={protectedRoute(<Record />)} />

        {/* For any unset paths, show the landing page*/}
        <Route path="*" element={<Landing />} />
      </Routes>
      <Footer isLoggedIn={isLoggedIn} />
    </>
  );
}

export default App;
