import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  faGauge,
  faSnowflake,
  faTag,
  faUsers,
  faKey,
  faRightFromBracket,
  faBars,
  faTimes,
  faBolt,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp as faWhatsappBrand } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useAuth } from "../../context/AuthContext";

const DashboardLayout = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const { logout, isSuperAdmin, admin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  const navItems = [
    {
      path: "/admin/dashboard",
      icon: faGauge,
      label: t("dashboard.overview"),
      exact: true,
    },
    {
      path: "/admin/dashboard/products",
      icon: faSnowflake,
      label: t("dashboard.products"),
    },
    {
      path: "/admin/dashboard/brands",
      icon: faTag,
      label: t("dashboard.brands"),
    },
    {
      path: "/admin/dashboard/whatsapp",
      icon: faWhatsappBrand,
      label: t("dashboard.whatsapp"),
    },
    {
      path: "/admin/dashboard/admins",
      icon: faUsers,
      label: t("dashboard.admins"),
      superAdminOnly: true,
    },
    {
      path: "/admin/dashboard/change-password",
      icon: faKey,
      label: t("dashboard.changePassword"),
    },
  ];

  const isActive = (path, exact = false) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-dark-bg">
      <aside
        className={`fixed top-0 ${lang === "ar" ? "right-0" : "left-0"} h-full w-64 bg-white dark:bg-dark-card border-l border-gray-200 dark:border-dark-border z-30 transform transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="p-6 border-b border-gray-200 dark:border-dark-border">
          <div className="flex items-center gap-3">
            <FontAwesomeIcon
              icon={faBolt}
              className="w-8 h-8 text-primary-600"
            />
            <span className="text-xl font-bold">
              {lang === "ar" ? "القصري" : "Al Qesari"}
            </span>
          </div>
        </div>
        <nav className="p-4 space-y-2">
          {navItems
            .filter((item) => !item.superAdminOnly || isSuperAdmin)
            .map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive(item.path, item.exact)
                    ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300"
                    : "hover:bg-gray-100 dark:hover:bg-dark-border"
                }`}
              >
                <FontAwesomeIcon icon={item.icon} className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            ))}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <FontAwesomeIcon icon={faRightFromBracket} className="w-5 h-5" />
            <span>{t("dashboard.logout")}</span>
          </button>
        </nav>
      </aside>

      <div className={lang === "ar" ? "lg:mr-64" : "lg:ml-64"}>
        <header className="bg-white dark:bg-dark-card border-b border-gray-200 dark:border-dark-border sticky top-0 z-20">
          <div className="px-6 py-4 flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2"
            >
              <FontAwesomeIcon
                icon={sidebarOpen ? faTimes : faBars}
                className="w-6 h-6"
              />
            </button>
            <h1 className="text-xl font-semibold">{admin?.name}</h1>
          </div>
        </header>
        <main className="p-6">
          <Outlet />
        </main>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default DashboardLayout;
