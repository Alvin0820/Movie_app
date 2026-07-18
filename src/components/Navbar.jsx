import { Link } from "react-router"

function Navbar({ favoriteCount }) {
    return(
        <nav>
            <Link to="/">Home</Link>

            <Link to="/favorites">
            ❤️ Favorites ({favoriteCount})
            </Link>
        </nav>
    )
}

export default Navbar;