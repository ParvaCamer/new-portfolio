import Header from './components/header/Header.tsx'
import HomePage from './pages/Home.tsx'

const App = () => {
    return (
        <>
            <div className="wrapper-main-container">
                <Header />
                <HomePage />
            </div>
        </>
    )
}

export default App