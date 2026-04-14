import { useState } from "react";

function SearchBar(){
    const [searchTerm, setQuery] = useState("");
    const items = ["python", "webDev", "Machine Learning", "Remote", "Design", "Frontend", "Backend"];
    const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return (
        <>
        <div className="search-bar">
        <input
          type="text"
          placeholder="Search for jobs, companies, or locations"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div>
        <ul className="search-results-list">
            {filteredItems.map((item, index) => (
            <li key={index}>{item}</li>
        ))}
        </ul>
      </div>
        </>
    );
}

export default SearchBar;