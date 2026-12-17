
import { useNavigate } from "react-router-dom";
import useToggle from "../hooks/useToggle";
import { Bell, Menu, Plus } from "lucide-react";

interface HeaderProps {
  onMenuClick?: () => void;
  isMenuOpen?: boolean;
}

const Header = ({ onMenuClick, isMenuOpen = false }: HeaderProps) => {

import { Bell, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useToggle from "../hooks/useToggle";
const Header = () => {

  const {
    value: showNotifications,
    toggle: toggleNotifications,
    close: closeNotifications,
  } = useToggle(false);
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userName = localStorage.getItem("userName") || "Master Potter";


  return (
    <header className="bg-neutral/95 backdrop-blur-xs border-b border-black/5 flex items-center justify-between gap-2 z-50 h-14 sm:h-16 px-3 sm:px-6 font-bold fixed top-0 left-0 right-0 w-full">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        {onMenuClick && (
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            onClick={onMenuClick}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-primary hover:bg-primary/10 transition cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex items-center gap-2 min-w-0 text-left cursor-pointer"
        >
          <span className="font-header text-primary text-base sm:text-xl lg:text-2xl truncate">
            Little Wonders
          </span>
        </button>

        <span className="hidden lg:inline text-xs font-body font-medium text-darkText/75 truncate">

  return (
    <header className="bg-neutral flex items-center z-10 justify-between py-4 px-6 font-bold fixed top-0 w-full ">
      {/* div for the elements on the top-left on the header */}
      <div className="items-center flex gap-5 ">
        <h2 className="font-header text-primary text-2xl px-8">
          Little Wonders
        </h2>
        <span className="text-xs font-body font-medium text-darkText">

          Artisan Studio Portal
        </span>
      </div>


      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        <span className="hidden xl:inline text-xs font-body font-medium text-darkText/75 truncate mr-1">
          Oakhaven Ceramics • Studio Active
        </span>


      {/* div for the elements on the top-right on the header */}
      <div className="flex items-center gap-5">
        <span className="text-xs font-body font-medium text-darkText">
          Oakhaven Ceramics • Studio Active
        </span>

        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"

            aria-expanded={showNotifications}
            onClick={toggleNotifications}
            className="flex items-center justify-center p-2 rounded-full hover:bg-black/5 transition cursor-pointer"
          >
            <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
          </button>

          {showNotifications && (
            <div className="fixed sm:absolute top-14 sm:top-full left-3 right-3 sm:left-auto sm:right-0 mt-2 sm:w-64 bg-neutral border border-gray-200 rounded-xl shadow-lg p-3 z-50 text-xs font-normal text-darkText">

            onClick={toggleNotifications}
            className="flex items-center justify-center cursor-pointer"
          >
            <Bell className="w-5 h-5 text-primary" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-64 bg-neutral border border-gray-200 rounded-xl shadow-lg p-3 z-50 text-xs font-normal text-darkText">

              <div className="flex items-center justify-between pb-2 mb-2 border-b border-gray-200 font-semibold">
                <span>Notifications</span>
                <button
                  type="button"

                  aria-label="Close notifications"
                  onClick={closeNotifications}
                  className="cursor-pointer text-darkText/70 hover:text-darkText px-1.5 py-0.5 rounded"
                >
                  ✕

                  onClick={closeNotifications}
                  className="cursor-pointer text-darkText/70 hover:text-darkText"
                >
                  X

                </button>
              </div>
              <p className="py-1">New order received</p>
              <p className="py-1">Payout batch ready</p>
            </div>
          )}
        </div>


        <button
          type="button"
          className="flex items-center gap-1 bg-primary text-neutral rounded-3xl text-xs px-2.5 sm:px-3.5 py-1.5 cursor-pointer font-medium transition duration-150 hover:bg-primary/85 whitespace-nowrap shrink-0"
          onClick={() => navigate("/add-product")}
        >
          <Plus className="w-3.5 h-3.5 shrink-0" />
          <span className="font-body hidden sm:inline">New Creation</span>
          <span className="font-body sm:hidden">New</span>
        </button>

        <div className="shrink-0">
          {isLoggedIn ? (
            <button
              type="button"
              className="flex items-center gap-2 rounded-2xl text-xs border border-gray-300 px-2 sm:px-3 py-1 transition duration-150 hover:border-primary whitespace-nowrap cursor-pointer"

        <button
          className="flex self-center items-center gap-1 bg-primary text-neutral rounded-3xl text-xs px-3 py-1 cursor-pointer font-medium transition duration-150 hover:bg-primary/70"
          onClick={() => navigate("/add-product")}
        >
          <Plus className="w-3 h-3" />
          <span className="font-body">New Creation</span>
        </button>

        <div>
          {isLoggedIn ? (
            <button
              type="button"
              className="flex gap-2 rounded-2xl justify-between text-xs border-2 border-gray-300 px-3 py-0.5 transition duration-150 hover:border-primary"

            >
              <img
                src="images/cat.JPG"
                alt={userName}

                className="size-6 rounded-full object-cover shrink-0"
              />
              <span className="hidden sm:inline font-body text-primary max-w-28 truncate">

                className="size-6 rounded-full"
              />
              <span className="flex font-body text-primary self-center">
                {userName}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate("/login")}

              className="flex items-center rounded-2xl text-xs border-2 border-primary text-primary px-2.5 sm:px-4 py-1 font-body transition duration-150 hover:bg-primary hover:text-neutral cursor-pointer whitespace-nowrap"

              className="flex items-center rounded-2xl text-xs border-2 border-primary text-primary px-4 py-1 font-body transition duration-150 hover:bg-primary hover:text-neutral cursor-pointer"

            >
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
};


export default Header;

export default Header;

