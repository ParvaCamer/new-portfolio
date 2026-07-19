import type { Project } from "../../../data/Projects"

const RowProject = ({project}: {project: Project}) => {
    const onePlatform = project.platforms.length <= 1

    const backgroundStatus = (status: string) => {
        return `var(--status-${status.toLowerCase().replace(' ', '')})`
    }

    return (
        <>
            <div className="wrapper-row-project w-full px-16 flex justify-between items-center border-b-[.5px] border-[var(--accent)] pb-4">
                <div className="flex-1">
                    <img src={project.icon} 
                        alt={`Icon ${project.name}`} 
                        className="max-w-[55%] rounded-lg"
                    />
                </div>
                <h3 className="flex-2 text-h3">{project.name}</h3>
                <div className="flex-4 truncate">
                    <p className="pr-6 truncate">{project.tagline}</p>
                </div>
                <div className="container-status flex-1">
                    <div className="project-tag" style={{ backgroundColor: backgroundStatus(project.status)}}>
                        <span>{project.status}</span>
                    </div>
                </div>
                <div className="container-platforms flex justify-center flex-3">
                    <div className="project-tag gap-2 text-h3 px-3" style={{ backgroundColor: project.color }}>
                        {project.platforms.map((platform, id) => (
                            <div key={id} className="flex gap-2">
                                <span>{platform}</span>
                                {id < project.platforms.length - 1 && <span className={`separator w-px h-auto bg-[var(--bg-subtle)]`}></span>}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex-2 flex justify-center">
                    <a href={`/${project.name.toLowerCase()}`}>
                        <button className="h-full cursor-pointer">// See more</button>
                    </a>
                </div>
            </div>
        </>
    )
}

export default RowProject