import logo from "../assets/logo.svg";
import { useState } from "react";
import { Link } from "react-router-dom";

export function Header({ isLoggedIn, handleLogout }) {
  const [active, setActive] = useState(window.location.pathname || "/");
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = [
    { link: "/about", label: "About", className: "hover:text-[#13538b]" },
    { link: "/support", label: "Support", className: "hover:text-[#13538b]" },
    { link: "/contact", label: "Contact", className: "hover:text-[#13538b]" },
  ];
  const btnLinks = [];

  if (isLoggedIn) {
    navLinks.push({
      link: "/translate",
      label: "Translate",
      className: "hover:text-[#13538b]",
    });
    btnLinks.push({
      onClick: handleLogout,
      link: "/landing",
      label: "Logout",
      className:
        "py-2 px-7 rounded-[25px] text-black outline-2 outline-[#1469b1] hover:bg-[#1469b1] hover:text-white hover:outline-2 hover:outline-[#1469b1]",
    });
  } else {
    navLinks.push({
      link: "/demo",
      label: "Demo",
      className: "hover:text-[#13538b]",
    });
    (btnLinks.push({
      link: "/login",
      label: "Login",
      className:
        "py-2 px-7 rounded-[25px] text-black outline-2 outline-[#1469b1] hover:bg-[#1469b1] hover:text-white hover:outline-2 hover:outline-[#1469b1]",
    }),
      btnLinks.push({
        link: "/registration",
        label: "Register",
        className:
          "py-2 px-7 rounded-[25px] text-black outline-2 outline-[#1469b1] hover:bg-[#1469b1] hover:text-white hover:outline-2 hover:outline-[#1469b1]",
      }));
  }

  const handleLinkClick = (link) => {
    if (link.onClick) link.onClick();
    setActive(link.link);
    if (menuOpen) setMenuOpen(false);
  };
  const items = navLinks.map((link) => (
    <Link
      key={link.label}
      to={link.link}
      className={link.className}
      data-active={active === link.link}
      onClick={() => handleLinkClick(link)}
    >
      {link.label}
    </Link>
  ));
  const btnItems = btnLinks.map((link) => (
    <Link
      key={link.label}
      to={link.link}
      className={link.className}
      data-active={active === link.link}
      onClick={() => handleLinkClick(link)}
    >
      {link.label}
    </Link>
  ));
  const handleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  const styleOpenMenu = () => {
    if (menuOpen) {
      return "flex";
    }
    return "hidden";
  };
  function handleLogolink(isLoggedIn) {
    if (isLoggedIn) {
      return "/translate";
    } else {
      return "/landing";
    }
  }

  return (
    <header className="sticky top-0 z-[100] md:grid md:grid-cols-3 md:items-center bg-[rgba(255,255,255)] w-full py-5 px-10">
      <div className="flex justify-between">
        <Link
          to={handleLogolink(isLoggedIn)}
          key={handleLogolink(isLoggedIn)}
          data-active={active === handleLogolink(isLoggedIn)}
          onClick={() => {
            setActive(handleLogolink(isLoggedIn));
          }}
        >
          <img className="w-35 h-auto" src={logo} alt="logo" />
        </Link>
        <button
          className="md:hidden text-black focus:outline-none"
          onClick={handleMenu}
        >
          ☰
        </button>
      </div>

      <nav
        className={`${styleOpenMenu()} justify-center items-center text-[12px] flex-col gap-4 md:flex md:flex-row md:gap-8 my-0 mx-auto text-[rgb(31,57,80,0.7)] md:text-[15px]`}
      >
        {items}
      </nav>
      <nav
        className={`${styleOpenMenu()} justify-center items-center flex-col pt-5 md:pt-0 gap-5 md:flex md:flex-row md:gap-6`}
      >
        {btnItems}
      </nav>
    </header>
  );
}

export default Header;
