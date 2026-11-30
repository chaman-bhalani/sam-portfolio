import React from "react";
import Link from "next/link";
import content from "@/data/content.json";

const Footer = () => {
  const { footer } = content;

  return (
    <footer className="border-t border-border-secondary bg-background-primary py-xl sm:py-xxl">
      <div className="container mx-auto px-md sm:px-lg lg:px-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-xl pb-xl border-b border-border-secondary">
          {/* Brand */}
          <div className="space-y-xs">
            <div className="flex items-center gap-sm">
              <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center text-white font-heading font-bold text-sm shadow-[0_2px_0_0_#1d4ed8]">
                {footer.brand.initial}
              </div>
              <span className="font-heading font-bold text-text-primary text-lg">
                {footer.brand.name}
              </span>
            </div>
            <p className="text-text-secondary text-text-sm max-w-sm">
              {footer.brand.description}
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center gap-md sm:gap-xl text-text-sm font-medium text-text-secondary">
            {footer.links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {footer.social.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-text-primary transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom copyright & legal */}
        <div className="pt-lg flex flex-col sm:flex-row items-center justify-between gap-md text-xs text-text-secondary">
          <p>{footer.copyright}</p>

          <div className="flex items-center gap-md">
            {footer.legalLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-text-primary transition-colors cursor-pointer"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
