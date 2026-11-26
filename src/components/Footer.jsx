import themeSun from '../images/theme-sun.png';
import themeMoon from '../images/theme-moon.png';

function Footer(props) {
    let icon = themeSun;
    let label = "Switch to dark mode";
    if (props.theme === "dark") {
        icon = themeMoon;
        label = "Switch to light mode";
    }

    return (
        <footer className="site-footer">
            <p>&copy; 2026 PesoWise. All rights reserved.</p>
            
            <button className="theme-switch" type="button" title={label} onClick={props.onToggleTheme}>
                <img src={icon} alt={label} />
            </button>
        </footer>
    );
}

export default Footer;