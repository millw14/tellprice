"use client";

import { Sparkles, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="relative">
                            <div className="absolute inset-0 bg-[#d4af37] blur-lg opacity-30 group-hover:opacity-50 transition-opacity" />
                            <Sparkles className="relative w-6 h-6 text-[#d4af37]" />
                        </div>
                        <span className="text-xl font-bold text-white tracking-tight">
                            Check<span className="text-[#d4af37]">Price</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        <Link
                            href="/"
                            className="text-sm text-white/70 hover:text-white transition-colors"
                        >
                            Market
                        </Link>
                        <Link
                            href="#trending"
                            className="text-sm text-white/70 hover:text-white transition-colors"
                        >
                            Trending
                        </Link>
                        <Link
                            href="#watchlist"
                            className="text-sm text-white/70 hover:text-white transition-colors"
                        >
                            Watchlist
                        </Link>
                    </nav>

                    {/* CTA Button */}
                    <div className="hidden md:flex items-center gap-4">
                        <button className="px-4 py-2 text-sm font-medium text-black bg-[#d4af37] rounded-lg hover:bg-[#b8962e] transition-colors">
                            Connect Wallet
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 text-white/70 hover:text-white"
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden py-4 border-t border-white/10">
                        <nav className="flex flex-col gap-4">
                            <Link
                                href="/"
                                className="text-sm text-white/70 hover:text-white transition-colors"
                            >
                                Market
                            </Link>
                            <Link
                                href="#trending"
                                className="text-sm text-white/70 hover:text-white transition-colors"
                            >
                                Trending
                            </Link>
                            <Link
                                href="#watchlist"
                                className="text-sm text-white/70 hover:text-white transition-colors"
                            >
                                Watchlist
                            </Link>
                            <button className="w-full px-4 py-2 text-sm font-medium text-black bg-[#d4af37] rounded-lg hover:bg-[#b8962e] transition-colors">
                                Connect Wallet
                            </button>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}
