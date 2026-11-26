import logoWide from "../images/logo-wide.png";
import logoWideDark from "../images/logo-wide-dark.png";

function Navbar(props) {
    let navLogo = logoWide;
    if (props.theme === "dark") {
        navLogo = logoWideDark;
    }

    return (
        <header className="site-header">
            <a className="brand"href="#home">
                <img src={navLogo} alt="PesoWise logo" />
            </a>
            <nav>
                <a href="#home">Home</a>
                <a href="#tips">Tips</a>
                <a href="#planner">Planner</a>
                <a href="#rule">50/30/20</a>
                <a href="#steps">Steps</a>
            </nav>
        </header>
    )
}

export default Navbar;