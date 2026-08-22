import { useState } from "react";
import { Link } from "react-router-dom";

function Icon({image, title, url, alt, hideTitle=false}) {

    const [isHovered, setIsHovered] = useState(false);

    const iconHover = {
        transform: isHovered ? 'scale(1.1)' : 'scale(1.0)',
        transition: "transform 0.3s ease",
    }

    const hoverIcon = () => setIsHovered(!isHovered)

    return (
        <div className="d-flex align-items-center justify-content-center flex-column">
            <Link to={url}>
                <img src={image} alt={alt} className="border border-1 border-dark rounded-3 shadow-lg" width={70} style={iconHover}
                    onMouseEnter={hoverIcon} onMouseLeave={hoverIcon} />
            </Link>
            {
                !hideTitle &&
                <div className="w-75 text-center">
                    <small className="text-light text-wrap" style={{textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)', userSelect: 'none'}}>{title}</small>
                </div>
            }
        </div>
    );
}

export default Icon;