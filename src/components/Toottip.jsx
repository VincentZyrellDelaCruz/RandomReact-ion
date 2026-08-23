import { useState } from "react";

function ToolTip({ label, description, inverse=false }) {
    const [ isToolTipOpen, setIsToolTipOpen ] = useState(false);

    const openToolTip = () => {
        setIsToolTipOpen(!isToolTipOpen);
    };

    return (
        <>
            <div className={`position-fixed start-50 translate-middle py-2 px-3 rounded-3 bg-gradient z-3 ${inverse ? 'bg-light text-dark' : 'bg-dark text-light'}`} style={{bottom: '15%', userSelect: 'none'}} hidden={!isToolTipOpen}>
                {description}
            </div>
            <div className={`position-fixed bottom-0 start-50 translate-middle mb-5 py-2 px-3 border border-3 border-primary rounded-pill fw-bold ${inverse ? 'bg-light text-dark' : 'bg-dark text-light'}`} onPointerEnter={openToolTip} onPointerLeave={openToolTip} style={{userSelect: 'none'}}>
                {label}
            </div>
        </>
    );
}

export default ToolTip;