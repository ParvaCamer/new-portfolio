function InformationButton({url, text}: {url: string, text: string}) {
    return(
        <>
            <div className="wrapper-button-info block w-auto h-auto">
                <a className="text-button uppercase" href={url}>
                    <span>{text}</span>
                </a>
            </div>
        </>
    )
}

export default InformationButton