import SearchBar from "./SearchBar";

function Hero() {
  return (
    <section className="hero-section">
        <div className="hero-content">
            <h1>Find Verified Internships and jobs</h1>
            <p>Curated opportunities. No spam.</p>
            <SearchBar />
        </div>
    </section>
  );
}

export default Hero;