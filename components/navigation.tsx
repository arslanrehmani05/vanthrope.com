'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, ExternalLink, Layers, Sparkles, Cpu } from 'lucide-react';

import VanthropeLogo from '@/components/brand-logo';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAiDropdownOpen, setIsAiDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const mainLinks = [
    { label: 'Capabilities', href: '/solutions' },
    { label: 'Agents', href: '/agents' },
    { label: 'Case Studies', href: '/work' },
    { label: 'Methodology', href: '/method' },
    { label: 'Tools', href: '/tools' },
    { label: 'Proof Ledger', href: '/proof-ledger' },
  ];

  const aiDivisions = [
    {
      name: 'Enterprise AI',
      href: 'https://enterprise.vanthrope.com',
      description: 'Custom enterprise AI agents & system integrations',
      icon: Layers,
    },
    {
      name: 'AI Studio',
      href: 'https://studio.vanthrope.com',
      description: 'Specialised standalone AI products on subscription',
      icon: Sparkles,
    },
    {
      name: 'AI Labs',
      href: 'https://labs.vanthrope.com',
      description: 'Applied AI engineering, RAG & model fine-tuning',
      icon: Cpu,
    },
  ];

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsAiDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-bg-primary/90 backdrop-blur-md border-b border-border-color">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-text-primary hover:opacity-85 transition-opacity"
          style={{ minHeight: '44px' }}
        >
          <VanthropeLogo className="w-7 h-7" />
          <span className="font-medium tracking-tight text-base sm:text-lg text-text-primary">Vanthrope</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {/* AI Divisions Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsAiDropdownOpen(!isAiDropdownOpen)}
              className="text-sm font-medium text-text-muted hover:text-text-primary transition-colors duration-200 flex items-center gap-1.5 focus:outline-none"
              style={{ minHeight: '44px' }}
              aria-expanded={isAiDropdownOpen}
            >
              <span>AI Divisions</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isAiDropdownOpen ? 'rotate-180 text-text-primary' : 'text-text-subtle'}`} />
            </button>

            {isAiDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-80 rounded-2xl bg-bg-secondary border border-border-color p-3 shadow-2xl backdrop-blur-xl animate-in fade-in-50 zoom-in-95 z-50">
                <div className="text-[10px] font-mono uppercase tracking-wider text-text-subtle px-3 pt-2 pb-1.5">
                  Vanthrope AI Divisions
                </div>
                <div className="space-y-1">
                  {aiDivisions.map((div) => {
                    const Icon = div.icon;
                    return (
                      <a
                        key={div.name}
                        href={div.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-bg-surface transition-colors"
                        onClick={() => setIsAiDropdownOpen(false)}
                      >
                        <div className="p-2 rounded-lg bg-bg-primary border border-border-color text-text-muted group-hover:text-text-primary shrink-0 transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-medium text-text-primary group-hover:text-text-primary">
                              {div.name}
                            </span>
                            <ExternalLink className="w-3 h-3 text-text-subtle group-hover:text-text-primary transition-colors" />
                          </div>
                          <p className="text-xs text-text-muted leading-relaxed line-clamp-1 mt-0.5">
                            {div.description}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {mainLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-text-muted hover:text-text-primary transition-colors duration-200"
              style={{ minHeight: '44px', display: 'inline-flex', alignItems: 'center' }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="btn-primary !px-5 !py-2 !text-xs font-semibold rounded-full hover:opacity-90 transition-all cursor-pointer ml-2"
            style={{ minHeight: '38px', display: 'inline-flex', alignItems: 'center' }}
          >
            Book Discovery Call
          </Link>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-text-primary hover:text-text-muted transition-colors flex items-center justify-center"
          style={{ minWidth: '44px', minHeight: '44px' }}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-20 z-40 bg-bg-primary flex flex-col justify-start px-8 py-8 lg:hidden overflow-y-auto border-t border-border-color">
          <nav className="flex flex-col gap-4">
            {/* AI Divisions in Mobile */}
            <div className="p-4 rounded-2xl bg-bg-secondary border border-border-color space-y-3">
              <div className="text-[10px] font-mono uppercase tracking-wider text-text-subtle">
                Vanthrope AI Divisions
              </div>
              <div className="flex flex-col gap-2">
                {aiDivisions.map((div) => {
                  const Icon = div.icon;
                  return (
                    <a
                      key={div.name}
                      href={div.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between p-2 rounded-xl hover:bg-bg-surface text-sm font-medium text-text-primary transition-colors"
                      style={{ minHeight: '44px' }}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-text-muted" />
                        <span>{div.name}</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-text-subtle" />
                    </a>
                  );
                })}
              </div>
            </div>

            {mainLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-text-primary border-b border-border-color pb-3 hover:text-text-muted transition-colors"
                style={{ minHeight: '44px', display: 'flex', alignItems: 'center' }}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <Link
                href="/about"
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-text-muted hover:text-text-primary py-2"
                style={{ minHeight: '44px', display: 'flex', alignItems: 'center' }}
              >
                About Founder &amp; Firm
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="btn-primary w-full text-center rounded-full !py-3 text-sm font-semibold"
                style={{ minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                Book a 20-minute discovery call
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
