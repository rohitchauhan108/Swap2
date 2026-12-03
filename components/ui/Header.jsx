'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Phone, Mail } from 'lucide-react';
import { COMPANY_INFO } from '@/data/companyData';
export default function Header({ currentRoute, onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'Swap Partnership' },
    { id: 'projects', label: 'Projects' },
    { id: 'swap-supply', label: 'Swap Supply' },
    { id: 'swap-services', label: 'Swap Services' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300 lg:static">
      {/* Top Utility Announcement Bar with SWAP Logo Blue Gradient */}
      <div className="bg-gradient-to-r from-[#00132B] via-[#001F43] to-[#0A3366] text-slate-200 text-xs py-2 px-4 sm:px-8 border-b border-[#143E6D]/50">
        <div className="max-w-7xl mx-auto flex justify-end gap-3 font-medium lg:pr-10">
          <div className="hidden items-center gap-5 text-[15px] tracking-wide md:flex">
            <a
              href={`tel:${COMPANY_INFO.phoneClean}`}
              className="flex items-center gap-1.5 text-white transition-colors hover:text-[#E6C687]"
            >
              <Phone className="h-3.5 w-3.5 text-[#E6C687]" aria-hidden="true" />
              {COMPANY_INFO.phone}
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center gap-1.5 text-white transition-colors hover:text-[#E6C687]"
            >
              <Mail className="h-3.5 w-3.5 text-[#E6C687]" aria-hidden="true" />
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200 py-4'
            : 'bg-white border-b border-slate-100 py-5'
        }`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-3 sm:px-5 xl:max-w-6xl xl:grid-cols-[1fr_auto_1fr] xl:gap-6 xl:px-0">
          {/* Brand Logo */}
          <div className="flex items-center shrink-0 xl:col-start-2 xl:row-start-1">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 text-left focus:outline-none group"
              aria-label="SWAP Windows Corp. Homepage"
            >
              <img
                src="/new-logo.webp"
                alt="SWAP Windows Corp."
                className="w-[min(44vw,170px)] sm:w-[220px] xl:w-[350px] transition-transform group-hover:scale-[1.02]"
              />
            </button>
          </div>

          {/* Primary Navigation (Desktop) */}
          <nav className="hidden xl:flex xl:col-start-1 xl:row-start-1 items-center justify-self-start gap-6 text-[20px] font-medium">
            {navItems.slice(0, 3).map((item) => {
              const isActive = currentRoute === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative flex shrink-0 items-center gap-1.5 whitespace-nowrap py-2.5 transition-colors ${
                    isActive
                      ? 'font-bold text-[#0A2540]'
                      : 'text-[#0A2540] hover:text-[#001831]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C59A45]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Secondary Navigation (Desktop) */}
          <div className="hidden xl:flex xl:col-start-3 xl:row-start-1 items-center justify-self-end gap-6 shrink-0">
            {navItems.slice(3).map((item) => {
              const isActive = currentRoute === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative whitespace-nowrap py-2.5 text-[20px] font-medium transition-colors ${
                    isActive
                      ? 'font-bold text-[#0A2540]'
                      : 'text-[#0A2540] hover:text-[#001831]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C59A45]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex xl:hidden col-start-2 row-start-1 items-center justify-self-end gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-[#0A2540] focus:outline-none"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          className="xl:hidden absolute inset-x-0 top-full z-50 flex max-h-[calc(100dvh-7rem)] flex-col justify-between overflow-y-auto border-t border-slate-200 bg-white px-6 py-8 animate-in slide-in-from-top-4 duration-200"
        >
          <div className="space-y-6">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => {
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onNavigate(item.id);
                    }}
                    aria-current={currentRoute === item.id ? 'page' : undefined}
                    className={`flex items-center justify-between border-b border-slate-100 py-2 text-left font-heading text-lg ${
                      currentRoute === item.id
                        ? 'font-bold text-[#0A2540]'
                        : 'text-slate-800'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </button>
                );
              })}
            </nav>

          </div>

          <div className="pt-8 border-t border-slate-200 mt-8">
            <div className="space-y-3">
              <a
                href={`tel:${COMPANY_INFO.phoneClean}`}
                className="flex items-center gap-3 text-sm font-medium text-[#0A2540]"
              >
                <Phone className="h-4 w-4 text-[#C59A45]" aria-hidden="true" />
                {COMPANY_INFO.phone}
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-3 text-sm font-medium text-[#0A2540]"
              >
                <Mail className="h-4 w-4 text-[#C59A45]" aria-hidden="true" />
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
