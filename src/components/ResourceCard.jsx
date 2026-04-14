function ResourceCard({ resource }) {
    return (
        <>
        <div className="resource-card">
            <h3>{resource.category}</h3>
            <h2>{resource.title}</h2>
            <p>{resource.description}</p>
            <p>{resource.readTime}</p>
        </div>
        </>
    )
}

export default ResourceCard;