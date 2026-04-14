function JobCard({ job }) {
  return (
    <div className="job-card">
      
      {/* Top Row */}
      <div className="job-top">
        <div className="job-left">
          <div className="job-logo">{job.company[0]}</div>

          <div>
            <h3>{job.title}</h3>
            <p className="company">{job.company}</p>
            <p className="location">{job.location}</p>
          </div>
        </div>

        <span className="badge">New</span>
      </div>

      {/* Tags */}
      <div className="tags">
        {job.tags.map((tag, index) => (
          <span key={index}>{tag}</span>
        ))}
      </div>

      {/* Bottom Row */}
      <div className="job-bottom">
        <p className="salary">{job.salary}</p>
        <button className="apply-button">Apply</button>
      </div>

    </div>
  );
}

export default JobCard;