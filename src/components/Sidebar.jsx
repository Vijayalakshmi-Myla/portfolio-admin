"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Sidebar() {
  const pathname = usePathname(); 
  const [collapsed, setCollapsed] = useState(false);

  const links = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Skills", href: "/skills" },
    { name: "Projects", href: "/projects" },
    { name: "Media Upload", href: "/upload" },
    { name: "Contact", href: "/contact" },
  ];

  function logout(){
    localStorage.removeItem("token");
    window.location.href="/login"
  }

  return (
    <aside
      className={`${
        collapsed ? "w-20" : "w-64"
      } bg-linear-to-b from-purple-400 to-indigo-500 h-screen text-white shadow-lg transition-all duration-300 flex flex-col`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-white/20">
        {!collapsed && <h1 className="text-2xl font-bold">Admin Portal</h1>}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-white text-xl font-bold"
        >
          {collapsed ? "➡️" : "⬅️"}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-6 flex flex-col space-y-2 px-2">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={`block rounded-lg px-4 py-3 text-white/90 hover:bg-white/20 transition ${
              pathname === link.href ? "bg-white/30 font-semibold" : ""
            }`}
          >
            {link.name}
          </a>
        ))}
      </nav>

      {/* Footer / Logout */}
      <div className="p-6 border-t border-white/20">
        <button className="w-full bg-white/20 hover:bg-white/30 py-2 rounded-lg transition"
        onClick={logout}>
          Logout
        </button>
      </div>
    </aside>
  );
}
