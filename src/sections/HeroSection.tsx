import InformationButton from "../components/buttons/InformationButton"
import imgTest from '../assets/image-test.png'

const HeroSection = () => {
    return (
        <>
            <section className="h-[calc(100vh-104px)] has-margin-auto max-w-7xl flex">
                <div className="home-container-infos h-full w-3/5 flex flex-col justify-end gap-20 pb-32">
                    <h1 className="text-hero">Lorem ipsum<br />amet consectetur adipiscing</h1>
                    <div className="flex justify-end gap-8">
                        <InformationButton url='#projects' text='See my work'/>
                        <div className="h-auto w-[1.5px] bg-[var(--text-primary)]"></div>
                        <InformationButton url='#contact' text='Get in touch'/>
                    </div>
                </div>
                <aside className="w-2/5 h-full flex justify-end">
                    <img src={imgTest} alt="" className="object-contain"/>
                </aside>
            </section>
        </>
    )
}

export default HeroSection