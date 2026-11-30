"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";
import content from "@/data/content.json";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { personal, navigation } = content;

  // Close only when crossing into desktop breakpoint
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia("(min-width: 768px)");
    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mql.addEventListener("change", handleMediaChange);
    return () => mql.removeEventListener("change", handleMediaChange);
  }, []);

  const toggle = () => setOpen((prev) => !prev);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background-primary border-b border-border-secondary transition-colors duration-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-sm group">
          <div className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center text-white font-heading font-bold text-lg shadow-[0_3px_0_0_#1d4ed8] group-hover:scale-105 transition-transform">
            {personal.initial}
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-text-primary text-base sm:text-lg leading-tight">
              {personal.name}
            </span>
            <span className="text-xs text-text-secondary font-medium">
              {personal.role}
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-lg">
          {navigation.links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-text-secondary hover:text-text-primary text-sm font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Action */}
        <div className="hidden md:flex items-center gap-md">
          <ThemeToggle />
          <Button href={navigation.action.href} size="sm" variant="primary">
            {navigation.action.label}
          </Button>
        </div>

        {/* Mobile Actions: Theme Toggle & Hamburger */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            id="mobile-menu-toggle-btn"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={toggle}
            className="relative z-50 w-11 h-11 flex items-center justify-center rounded-xl border border-border-secondary bg-background-primary text-text-primary hover:bg-background-secondary active:scale-95 transition-all cursor-pointer select-none"
            style={{ touchAction: "manipulation" }}
          >
            <svg
              className="w-6 h-6 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Backdrop (Tap outside to close) */}
      {open && (
        <div
          id="mobile-menu-backdrop"
          onClick={close}
          className="md:hidden fixed inset-0 top-20 bg-black/40 backdrop-blur-sm z-40"
          aria-hidden="true"
          style={{ touchAction: "manipulation" }}
        />
      )}

      {/* Mobile Menu Dropdown Overlay (Floats above page content without pushing/scrolling it) */}
      {open && (
        <div
          id="mobile-menu"
          className="md:hidden absolute top-full left-0 right-0 w-full bg-background-primary border-b border-border-secondary shadow-2xl z-50 px-6 py-6 space-y-4 max-h-[calc(100dvh-5rem)] overflow-y-auto transition-colors"
        >
          <nav className="flex flex-col space-y-3">
            {navigation.links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={close}
                className="text-text-primary hover:text-brand-primary text-lg font-medium py-2 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="pt-4 border-t border-border-secondary">
            <Button
              href={navigation.action.href}
              onClick={close}
              fullWidth
              size="md"
              variant="primary"
            >
              {navigation.action.label}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
