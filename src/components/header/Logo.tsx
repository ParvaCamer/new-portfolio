import SvgLogo from '../../assets/logo/website-logo.svg?react'

function Logo() {
    return(
        <>
            <div className='wrapper-logo flex-1'>
                <a className='block max-w-max' href='/'>
                    <SvgLogo />
                </a>
            </div>
        </>
    )
}

export default Logo