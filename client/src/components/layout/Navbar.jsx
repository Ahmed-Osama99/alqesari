import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import {
  faBars,
  faTimes,
  faMagnifyingGlass,
  faSun,
  faMoon,
  faBolt,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp as faWhatsappBrand } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang } = useLanguage();
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { path: "/shop", label: t("nav.shop") },
    { path: "/#installation", label: t("nav.installation") },
    { path: "/#how-it-works", label: t("nav.howItWorks") },
    { path: "/#support", label: t("nav.support") },
  ];

  const isAdmin = location.pathname.startsWith("/admin");
  if (isAdmin) return null;

  return (
    <nav className="sticky top-0 z-40 bg-white/90 dark:bg-dark-bg/90 backdrop-blur-md border-b border-gray-200 dark:border-dark-border transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <FontAwesomeIcon
              icon={faBolt}
              className="w-8 h-8 text-primary-600"
            />
            <span className="text-xl font-bold">
              {lang === "ar" ? "القصيري" : "Al Qesari"}
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-gray-700 dark:text-dark-text hover:text-primary-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-dark-card rounded-full transition-colors"
            >
              <FontAwesomeIcon icon={faMagnifyingGlass} className="w-5 h-5" />
            </button>
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-gray-100 dark:hover:bg-dark-card rounded-full transition-colors text-green-600"
            >
              <FontAwesomeIcon icon={faWhatsappBrand} className="w-5 h-5" />
            </a>
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-gray-100 dark:hover:bg-dark-card rounded-full transition-colors"
            >
              <FontAwesomeIcon
                icon={theme === "dark" ? faSun : faMoon}
                className="w-5 h-5"
              />
            </button>
            <button
              onClick={toggleLang}
              className="px-3 py-1 border border-gray-300 dark:border-dark-border rounded-full text-sm font-medium hover:bg-gray-100 dark:hover:bg-dark-card transition-colors"
            >
              {lang === "ar" ? "EN" : "AR"}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              <FontAwesomeIcon
                icon={mobileMenuOpen ? faTimes : faBars}
                className="w-6 h-6"
              />
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="pb-4">
            <input
              type="search"
              placeholder={t("common.search")}
              className="w-full px-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg bg-white dark:bg-dark-card text-gray-900 dark:text-dark-text focus:ring-2 focus:ring-primary-500 outline-none"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  window.location.href = `/shop?search=${e.target.value}`;
                }
              }}
            />
          </div>
        )}
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-dark-card border-t border-gray-200 dark:border-dark-border">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-gray-700 dark:text-dark-text hover:text-primary-600"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
