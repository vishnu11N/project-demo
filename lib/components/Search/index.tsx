import React, { useState, type ChangeEvent } from "react";
import { Search } from "lucide-react";
import "./search.css";

interface SearchBoxProps {
  onClick: (searchTerm: string) => void;
}

const SearchBox: React.FC<SearchBoxProps> = ({ onClick }) => {
  const [searchInput, setSearchInput] = useState<string>("");

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };

  const handleSearchSubmit = () => {
    if (searchInput.trim()) {
      onClick(searchInput.trim());
    }
  };

  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="SEARCH BY BOOKING ID"
        className="search-input"
        onChange={handleSearchChange}
        value={searchInput}
      />
      <button className="search-button" onClick={handleSearchSubmit}>
        <Search className="search-icon" />
      </button>
    </div>
  );
};

export default SearchBox;
