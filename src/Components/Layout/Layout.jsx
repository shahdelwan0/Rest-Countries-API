import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
    return (
        <div className="bg-white dark:bg-blue-950">
            <Navbar />
            <Outlet />
        </div>
    )
}

export default Layout
