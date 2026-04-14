import JobCards from "./components/JobCards";
import Navbar from "./components/Navbar";
import './components/components.css';
import Hero from "./components/Hero";
import ResourceList from "./components/ResourceList";
import Footer from "./components/Footer";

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
  const resources = [
    {
    id: 1,
    category: "Web Development",
    title: "Complete Guide to React Hooks",
    description: "Master useState, useEffect...",
    readTime: "8 min read"
  },
  {
    id: 2,
    category: "Data Science",
    title: "Getting Started with Python for Data Science",
    description: "Learn Python basics, libraries...",
    readTime: "10 min read"
  }
]
  return (
    <div>
      <Navbar />
      <Hero />
      <h1 className="latest-opportunities">Latest Opportunities</h1>
      <JobCards jobs={jobs} />
      <h2 className="learning-opportunities">Learning Opportunities</h2>
      <ResourceList resources={resources} />
      <Footer />
      <footer>
        <p>&copy; 2024 InternConnect. All rights reserved.</p>
      </footer>
  </div>
  )
}

export default App