import { House } from "lucide-react";
import { Link } from "react-router-dom";


function HomeButton({ inverse=false }) {
    return (
        <Link className={`position-fixed top-0 start-0 p-2 m-1 border border-3 rounded-pill ${inverse ? 'border-light' : 'border-dark'}`}
            to={'/'}
            style={{ textDecoration: 'none' }}>
            <House />
        </Link>
    );
};

export default HomeButton;