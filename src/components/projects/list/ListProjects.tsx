import { projectsData } from "../../../data/Projects"
import RowProject from "./RowProject"

const ListProjects = () => {
    return (
        <div className="wrapper-list-projects flex flex-col gap-4 flex-4 bg-[var(--bg-elevated)] rounded-br-[var(--radius-xl)]">
            {projectsData.map((project) => (
                <RowProject key={project.name} project={project}/>
            ))}
        </div>
    )
}

export default ListProjects