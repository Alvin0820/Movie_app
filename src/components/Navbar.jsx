import { Link } from "react-router"

function Navbar({ favoriteCount }) {
    return(
        <nav style={{ display: "flex", justifyContent: "space-between", padding: 16}}>
            <Link to="/"><strong>Movie App </strong></Link>
            <span>❤️ {favoriteCount}</span>
        </nav>
    );
}

export default Navbar;