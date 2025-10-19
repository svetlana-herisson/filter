export const ProjectList = ({ projects }) => {
    return (
        <div className="projects">
            {projects.map((project) => (
                <div key={project.id}>
                    <img src={project.img} alt={project.category} />
                </div>
            ))}
        </div>
    )
}