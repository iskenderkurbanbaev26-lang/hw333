import style from './footer.module.css'

export default function Footer() {
    return (
        <footer>
            <nav className={style.navigate}>
                <li>Home</li>
                <li>Episodes</li>
                <li>About</li>
                <li>Contact</li>
            </nav>
        </footer>
    )
}
