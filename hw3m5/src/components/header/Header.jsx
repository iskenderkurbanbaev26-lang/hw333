import style from './header/header.module.css';

export default function Header() {
    return (
        <header className={`site-header ${style.header}`} >
            <h2>Castaway</h2>
            <nav className="site-nav">
                <ul className={style.navigate}>
                    <li className="active">Home</li>
                    <li>Episodes</li>
                    <li>About</li>
                    <li>Contact</li>
                </ul>
            </nav>
        </header>
    )
}