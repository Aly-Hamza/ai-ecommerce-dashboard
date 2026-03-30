"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Products", href: "/products" },
    { name: "Orders", href: "/orders" },
  ];

  return (
    <div className="h-screen w-45 bg-gray-900 text-white p-2">
      <h1 className="text-xl font-bold mb-5 mt-4 px-2">AI Dashboard</h1>

      <nav className="space-y-3">
        {links.map((link) => {
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.name}
              href={link.href}
              className={`block px-3 py-2 rounded-md transition ${
                isActive
                  ? "bg-gray-700"
                  : "hover:bg-gray-800 text-gray-300"
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}