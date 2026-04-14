import JobCards from "./components/JobCards";
import Navbar from "./components/Navbar";
import './components/components.css';
import Hero from "./components/Hero";

function App(){
  const jobs = [
    {
        id: 2,
        title: "Frontend Intern",
        company: "Startup",
        location: "Bangalore",
        tags: ["React", "CSS"]
    },
    {
        id: 1,
        title: "Python Intern",
        company: "Google",
        location: "Remote",
        tags: ["Python", "Backend"]
    },
    {
        id: 2,
        title: "Frontend Intern",
        company: "Startup",
        location: "Bangalore",
        tags: ["React", "CSS"]
    },
    {
        id: 1,
        title: "Python Intern",
        company: "Google",
        location: "Remote",
        tags: ["Python", "Backend"]
    }
    ]
  return (
    <div>
      <Navbar />
      <Hero />
      <h1 className="latest-opportunities">Latest Opportunities</h1>
      <JobCards jobs={jobs} />
    <footer>
      <div className="footer-content">
        <p>&copy; 2023 Job Board. All rights reserved.</p>
      </div>
    </footer>
  </div>
  )
}

export default App