import type { Project } from "../../data/Projects"

const CardProject = ({ project, className }: {project: Project, className?: string}) => {
    return (
        <>
            <div className={`card-project bg-[var(--bg-subtle)] ${className}`}>
                <img src={project.icon} alt="" />
            </div>
        </>
    )
}

export default CardProject