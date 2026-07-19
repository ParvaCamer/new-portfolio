import { menuLinks } from "../../data/MenuLinks"

function Menu() {
    return(
        <>
            <div className="wrapper-menu flex-2">
                <ul className="flex text-nav">
                    {menuLinks.map(link => 
                        <li key={link.name} className="menu-nav-li flex-auto text-right">
                            <a href={link.url}>{link.name}</a>
                        </li>
                    )}
                </ul>
            </div>
        </>
    )
}

export default Menu