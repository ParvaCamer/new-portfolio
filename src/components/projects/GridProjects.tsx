import { projectsData } from "../../data/Projects"
import CardProject from "./CardProject"

const GridProjects = () => {
    return (
        <>
            <div className="grid grid-cols-12 gap-4 w-full">
                <div className="col-span-3 h-full bg-[var(--bg-subtle)]"></div>
                <CardProject project={projectsData[0]} className="col-span-7"/>
                <CardProject project={projectsData[0]} className="col-start-3 col-span-7"/>
                <div className="col-span-2 h-full bg-[var(--bg-subtle)]"></div>
                <div className="col-span-4 h-full bg-[var(--bg-subtle)]"></div>
                <CardProject project={projectsData[0]} className="col-span-5"/>
                <div className="col-span-3 h-full bg-[var(--bg-subtle)]"></div>
            </div>
        </>
    )
}

export default GridProjects