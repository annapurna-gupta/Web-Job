import JobCard from "./JobCard";

function JobCards({jobs}) {
        return (
            <div className="job-cards-container">
                {
                    jobs.map((job) => (
                        <JobCard key={job.id} job={job} />
                    ))
                }
            </div>
        )
}

export default JobCards;