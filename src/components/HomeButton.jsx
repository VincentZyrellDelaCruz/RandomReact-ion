import { House } from "lucide-react";
import { Link } from "react-router-dom";


function HomeButton() {
    return (
        <Link className="position-fixed top-0 start-0 p-2 m-1 border border-3 border-dark rounded-pill"
            to={'/'}
            style={{ textDecoration: 'none' }}>
            <House />
        </Link>
    );
};

export default HomeButton;