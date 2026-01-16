import { Link } from 'react-router-dom';
import { useTheme } from '../../Context/ThemeContext';
import styles from './Navbar.module.css';
import { BsMoon, BsSun } from "react-icons/bs";
export default function Navbar() {
    const { dark, setDarkTheme } = useTheme()
    return (
        <nav className={`${styles.nav} ps-20 pe-20 p-6 flex items-center justify-between shadow bg-white dark:bg-blue-950 text-black dark:text-white`}>
            <Link to={'/'}><h1 className='font-bold text-2xl'>Where in the world?</h1></Link>
            <div className="toggler flex justify-between items-center gap-2 cursor-pointer" onClick={() => setDarkTheme(!dark)}>
                {dark ? <BsSun /> : <BsMoon />}
                <button type='button' className='cursor-pointer'>{dark ? "Light Mode" : "Dark Mode"}</button>
            </div>
        </nav>
    );
}