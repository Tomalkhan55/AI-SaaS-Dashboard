import { useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useTheme } from "../../context/ThemeContext";

const titles = {
  "/": "Overview",
  "/users": "Users",
  "/ai": "AI Assistant",
  "/settings": "Settings",
};

export default function Layout({ children }) {
  const { isDark } = useTheme();
  const { pathname } = useLocation();

  return (
    <div className={`flex h-screen overflow-hidden ${isDark ? "bg-dark-bg" : "bg-light-bg"}`}>
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title={titles[pathname] || "Dashboard"} />
        <main className="flex-1 overflow-y-auto scrollbar-hide p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
