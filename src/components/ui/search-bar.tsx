"use client";

import { Search, X } from "lucide-react";
import { useState } from "react";

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export function SearchBar({
    value,
    onChange,
    placeholder = "Search coins...",
}: SearchBarProps) {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <div
            className={`relative flex items-center gap-3 glass-panel px-4 py-3 transition-all duration-300 ${isFocused
                ? "border-white/30"
                : "hover:border-white/15"
                }`}
        >
            <Search
                className={`w-5 h-5 transition-colors duration-300 ${isFocused ? "text-white" : "text-white/40"
                    }`}
            />
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder={placeholder}
                className="flex-1 bg-transparent text-white placeholder-white/40 outline-none text-sm"
            />
            {value && (
                <button
                    onClick={() => onChange("")}
                    className="p-1 hover:bg-white/10 rounded-full transition-colors"
                >
                    <X className="w-4 h-4 text-white/40 hover:text-white" />
                </button>
            )}
        </div>
    );
}
