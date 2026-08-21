import { useEffect, useRef, useState } from "react";


function CatchMe() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [isFailed, setIsFailed] = useState(false);
    const [timeLeft, setTimeLeft] = useState(10); // in seconds
    // const [speed, setSpeed] = useState(3);
    // const [cheeseTime, setCheeseTime] = useState(2); // in seconds
    const [cooldown, setCooldown] = useState(false);
    const [cheese, setCheese] = useState(false);
    const [cheesePosition, setCheesePosition] = useState({ top: '0px', left: '0px' });
    const mouseRef = useRef({ x: 0, y: 0 });
    const posRef = useRef({ x: 0, y: 0 });
    const divRef = useRef(null);
    const animationFrameId = useRef(null);
    const activeRef = useRef(false);
    const speedRef = useRef(3);
    // const timerId = useRef(null);
    // const cheeseTimerId = useRef(null); 
    const cooldownId = useRef(null);

    const startGame = () => {
        posRef.current = { x: 0, y: 0 };
        mouseRef.current = { x: 0, y: 0 };
        speedRef.current = 3;

        setIsPlaying(true);
        setTimeLeft(10);
    };

    const endGame = () => {
        posRef.current = { x: 0, y: 0 };
        mouseRef.current = { x: 0, y: 0 };
        setTimeLeft(0);
        setCheese(false);

        setCooldown(true);

        cooldownId.current = setTimeout(() => {
            setCooldown(false);
        }, 3000);

        setIsPlaying(false);
    };

    const displayCheese = () => {
        const randomTop = Math.floor(Math.random() * 90);
        const randomLeft = Math.floor(Math.random() * 90);

        setCheesePosition({
            top: `${randomTop}%`,
            left: `${randomLeft}%`,
        });

        setCheese(true); 
    };

    const gotCheese = () => {
        setCheese(false);
        setTimeLeft((prev) => prev + 5);
    }

    useEffect(() => {
        if (!isPlaying) return;

        const speedId = setInterval(() => {
            speedRef.current += 0.5; // Gradually increases the attacker's speed
        }, 1000);

        const timerId = setInterval(() => {
            setTimeLeft((prev) => {
                // STAMINA REACHED 100
                if (prev >= 100) {
                    clearInterval(timerId);
                    clearInterval(speedId);
                    endGame();
                    return 0;
                }

                // TIME/STAMINA RUNS OUT
                if (prev <= 1) {
                    clearInterval(timerId);
                    clearInterval(speedId);
                    endGame();
                    return 0;
                }

                return prev - 1
            });
        }, 1000);

        let counter = 0;

        const cheeseTimerId = setInterval(() => {
            if (!cheese) {
                clearInterval(cheeseTimerId);
                displayCheese();
                return 0;
            }

            if (counter >= 2) {
                clearInterval(cheeseTimerId);
                setCheese(false);
                counter = 0;
                return 0;
            }

            counter++;

        }, 1000);

        return () => {
            clearInterval(timerId);
            clearInterval(speedId);
            clearInterval(cheeseTimerId);
        };
        
    }, [isPlaying, cheese]);

    useEffect(() => {
        document.title = 'CATCH ME!';

        return () => {
            clearTimeout(cooldownId.current);
        };
    }, []);

    useEffect(() => {
        // const speed = 0.05;

        const handleMouseMove = (e) => {
            mouseRef.current = ({ 
                x: e.clientX,
                y: e.clientY
            });

            if (!isVisible) setIsVisible(true);
        };

        const handleMouseOut = (e) => {
            if (!e.relatedTarget && !e.toElement) {
                activeRef.current = false;

                if (animationFrameId.current) {
                    cancelAnimationFrame(animationFrameId.current);
                    animationFrameId.current = null;
                }
                
            }
        };

        const handleMouseOver = () => {
            if (!activeRef.current) {
                activeRef.current = true;
                animationFrameId.current = requestAnimationFrame(updateLoop);
            }
        }

        const updateLoop = () => {
            if (!activeRef.current) return;

            const dx = mouseRef.current.x - posRef.current.x - 20;
            const dy = mouseRef.current.y - posRef.current.y - 20;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance > 0) {
                posRef.current.x += (dx / distance) * speedRef.current;
                posRef.current.y += (dy / distance) * speedRef.current;
            }

            if (divRef.current) {
                divRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`
            }

            animationFrameId.current = requestAnimationFrame(updateLoop);
        };

        if (isPlaying) {
            window.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseout', handleMouseOut);
            document.addEventListener('mouseover', handleMouseOver);

            activeRef.current = true;
            animationFrameId.current = requestAnimationFrame(updateLoop);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            document.removeEventListener('mouseout', handleMouseOut);
            document.removeEventListener('mouseover', handleMouseOver);

            activeRef.current = false;

            if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
                animationFrameId.current = null;
            }
            
        };
        
    }, [isVisible, isPlaying]);

    return (
        <>
            {isPlaying ? <p className="text-center display-3"  style={{ fontFamily: "'Courier New', monospace" }}>{timeLeft}</p> 
                : <div className="text-center" style={{ fontFamily: "'Courier New', monospace" }}>
                    <p className="display-3 mt-5">CATCH ME!</p>
                    <p className="fs-3">*Pre-alpha version*</p>
                </div>}
            <div className="position-fixed top-50 start-50 translate-middle p-4 bg-primary" hidden={isPlaying || cooldown} onPointerEnter={startGame}></div>

            {/* Removes once the game is over */}
            {
                isPlaying &&
                <div className="position-fixed p-1 top-0 start-0 bg-danger rounded-pill"
                    ref={divRef}
                    onPointerEnter={endGame}
                    style={{
                        width: '50px',
                        height: '50px',
                        display: isVisible ? 'block' : 'none',
                        // pointerEvents: 'none',
                        willChange: 'transform',
                        //transition: `transform 0.1s ease-out`,
                        transform: 'translate(-50%, -50%)'
                    }}></div>
            }

            {
                cheese &&
                <div className="position-fixed p-1 bg-warning rounded-pill" 
                    onPointerEnter={gotCheese}
                    style={{
                        width: '50px',
                        height: '50px',
                        top: cheesePosition.top,
                        left: cheesePosition.left
                    }}></div>
            }
        </>
    );
}

export default CatchMe;