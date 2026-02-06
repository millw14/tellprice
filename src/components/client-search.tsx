"use client";

import { SearchBar } from "@/components/ui/search-bar";
import { useState } from "react";

export default function ClientSearch() {
    const [searchQuery, setSearchQuery] = useState("");

    // In a full implementation, this would filter coins or trigger a search
    // For now, it's a visual placeholder
    return (
        <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search coins..."
        />
    );
}
