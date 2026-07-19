import Logo from "./Logo"
import Menu from "./Menu"

function Header() {
    return (
        <>
            <div className="has-margin-auto max-w-7xl flex justify-between items-center py-5">
                <Logo />
                <Menu />
            </div>
        </>
    )
}

export default Header