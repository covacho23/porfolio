type ProjectProps = {
  title: string;
  description: string;
  technologies: string[];
  image: string; // 👈 nuevo
  demoUrl?: string;
  repoUrl?: string;
};

const ProjectCard = ({
  title,
  description,
  technologies,
  image,
  demoUrl,
  repoUrl,
}: ProjectProps) => {
  return (
    <div className="project-card">
      <div className="project-image">
        <img src={image} alt={title} />
      </div>

      <div className="project-content">
        <h3>{title}</h3>
        <p>{description}</p>

        <ul className="tech-list">
          {technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="project-links">
          {demoUrl && (
            <a href={demoUrl} target="_blank" rel="noopener noreferrer">
              Demo
            </a>
          )}
          {repoUrl && (
            <a href={repoUrl} target="_blank" rel="noopener noreferrer">
              Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
