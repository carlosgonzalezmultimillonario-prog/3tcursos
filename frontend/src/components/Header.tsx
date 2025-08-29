"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };

  const nav = [
    { label: "Inicio", href: "/" },
    { label: "Cursos", href: "/cursos" },
    { label: "Soluciones", href: "/soluciones" },
    { label: "Casos", href: "/casos" },
    { label: "Recursos", href: "/recursos" },
    { label: "Contacto", href: "/contacto" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#1E3A8A] text-white">
      <div className="mx-auto max-w-7xl px-4">
        <div className="h-16 md:h-20 flex items-center justify-between">
          {/* Logo / Marca */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-10 h-10 md:w-12 md:h-12">
              <Image
                src="https://res.cloudinary.com/dgwl8k0sn/image/upload/v1756497377/ChatGPT_Image_14_ago_2025_08_24_30_xlbkzp.png"
                alt="3T Cursos de TI Logo"
                fill
                className="object-contain"
                priority
                sizes="(max-width: 768px) 40px, 48px"
              />
            </div>
            <span className="font-semibold text-lg md:text-xl tracking-tight">
              3T Cursos de TI
            </span>
          </Link>

          {/* Navegación desktop */}
          <nav className="hidden md:flex items-center gap-10">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-base transition-all duration-200 ${
                  isActive(item.href)
                    ? "text-white font-medium bg-white/10 px-4 py-2 rounded-lg"
                    : "text-white/90 hover:text-[#7DD3FC]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Acciones desktop */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/area-empresa"
              className={`px-5 py-2.5 transition-colors text-base ${
                isActive("/area-empresa")
                  ? "text-white font-medium bg-white/10 rounded-lg"
                  : "text-white/90 hover:text-[#7DD3FC]"
              }`}
            >
              Área empresa
            </Link>
            <Link
              href="/cotizar"
              className="px-7 py-3.5 rounded-lg bg-white text-[#0C2533] font-medium hover:bg-white/90 transition-colors text-base"
            >
              Cotizar
            </Link>
          </div>

          {/* Botón mobile */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg hover:bg-white/10"
            aria-label="Abrir menú"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 6h16M4 12h16M4 18h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Drawer mobile */}
        {open && (
          <div className="md:hidden pb-4 space-y-1 border-t border-white/10">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block px-4 py-2 transition-colors ${
                  isActive(item.href)
                    ? "text-white font-medium bg-white/10"
                    : "text-white/90 hover:text-[#7DD3FC] hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 space-y-1">
              <Link
                              href="/area-empresa"
              className={`block px-4 py-2 transition-colors ${
                isActive("/area-empresa")
                  ? "text-white font-medium bg-white/10"
                  : "text-white/90 hover:text-[#7DD3FC] hover:bg-white/5"
              }`}
              >
                Área empresa
              </Link>
              <Link
                href="/cotizar"
                className="block mx-4 px-6 py-2 rounded-lg bg-white text-[#0C2533] font-medium hover:bg-white/90 text-center transition-colors"
              >
                Cotizar
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
