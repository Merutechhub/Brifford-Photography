"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { navigation, siteConfig } from "@/config/site";
import type { NavItem } from "@/types";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-[#2A2520]"
            : "bg-transparent"
        }`}
      >
        <div className="container-custom">
          <nav className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <Link href="/" className="relative z-10 flex items-center">
              <Image
                src="/logo-clean.png"
                alt="Brifford Media Company"
                width={200}
                height={124}
                className="object-contain h-12 lg:h-14 w-auto max-w-[160px] lg:max-w-[200px]"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => (
                <NavItemDesktop
                  key={item.label}
                  item={item}
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                />
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <Link href="/book" className="btn-primary">
                <span>Book Session</span>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden relative z-10 p-2 text-brand-text"
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#0A0A0A]/98 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full">
              <nav className="flex flex-col items-center gap-6">
                {navigation.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="text-2xl font-heading font-light text-brand-text hover:text-gold transition-colors"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navigation.length * 0.05, duration: 0.4 }}
                  className="mt-4"
                >
                  <Link
                    href="/book"
                    onClick={() => setIsMobileOpen(false)}
                    className="btn-primary"
                  >
                    <span>Book Session</span>
                  </Link>
                </motion.div>
              </nav>

              {/* Mobile Social Info */}
              <div className="absolute bottom-12 text-center">
                <p className="text-brand-text-secondary text-sm">
                  {siteConfig.email}
                </p>
                <p className="text-brand-text-muted text-sm mt-1">
                  {siteConfig.phone}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavItemDesktop({
  item,
  activeDropdown,
  setActiveDropdown,
}: {
  item: NavItem;
  activeDropdown: string | null;
  setActiveDropdown: (label: string | null) => void;
}) {
  const hasChildren = item.children && item.children.length > 0;

  if (!hasChildren) {
    return (
      <Link
        href={item.href}
        className="px-4 py-2 text-sm font-medium text-brand-text-secondary hover:text-gold transition-colors duration-300 tracking-wide uppercase"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setActiveDropdown(item.label)}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-brand-text-secondary hover:text-gold transition-colors duration-300 tracking-wide uppercase">
        {item.label}
        <ChevronDown
          size={14}
          className={`transition-transform duration-300 ${
            activeDropdown === item.label ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {activeDropdown === item.label && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 pt-2"
          >
            <div className="bg-surface border border-brand-border rounded-lg shadow-lg overflow-hidden min-w-[220px]">
              {item.children!.map((child) => (
                <Link
                  key={child.label}
                  href={child.href}
                  className="block px-5 py-3 text-sm text-brand-text-secondary hover:text-gold hover:bg-surface-elevated transition-all duration-200"
                >
                  {child.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
