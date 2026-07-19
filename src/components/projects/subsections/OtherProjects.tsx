import ListProjects from "../list/ListProjects"

const OtherProjects = () => {
    return(
        <>
            <section className="h-full">
                <div className="w-full bg-[var(--bg-elevated)] rounded-br-[var(--radius-xl)] pt-28 pb-32">
                    <h2 className="max-w-7xl has-margin-auto text-h2">All Projects</h2>
                    <p className="max-w-7xl has-margin-auto text-body-s">lorem ipsum dolor sit amet</p>
                </div>
                <div className="w-full flex bg-[var(--bg-elevated)]">
                    <ListProjects />
                    <div className="flex-1 flex justify-center bg-[var(--bg-primary)] rounded-tl-[var(--radius-xl)] overflow-hidden">
                        <span className="text-counter has-stroke">5</span>
                    </div>
                </div>
            </section>
        </>
    )
}

export default OtherProjects