import { useEffect, useRef, useState } from "react";
import HomeButton from '../components/HomeButton';
import { successImg, failImg, timeoutGif, darkWall } from '../assets';
import { timeoutSound, successSound, failSound } from '../assets/sounds'; 
import { useAudio } from "../hooks/useAudio";
import { Play, Skull } from "lucide-react";
import ToolTip from "../components/Toottip";

function CatchMe() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    // const [ isToolTipOpen, setIsToolTipOpen ] = useState(false);
    const [isOver, setIsOver] = useState({success: false, fail: false, timeout: false});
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
    const outcomeDecidedRef = useRef(false);
    const outcomeTimeoutRef = useRef(null);
    // const timerId = useRef(null);
    // const cheeseTimerId = useRef(null); 
    const cooldownId = useRef(5);
    const { play, preload } = useAudio();

    // In milliseconds
    const CHEESE_MS = {
        VISIBLE: 1200,
        GAP_START: 1500,
        GAP_GROWTH: 200
    };

    // STARTS/RESTARTS THE GAME
    const startGame = () => {
        posRef.current = { x: 0, y: 0 };
        mouseRef.current = { x: 0, y: 0 };
        speedRef.current = 3;
        outcomeDecidedRef.current = false;
        clearTimeout(outcomeTimeoutRef.current);

        setIsPlaying(true);
        setTimeLeft(10);
    };

    // ENDS THE GAME, EITHER SUCCESS, FAIL, OR TIMEOUT
    const endGame = () => {
        posRef.current = { x: 0, y: 0 };
        mouseRef.current = { x: 0, y: 0 };

        setTimeLeft(0);
        setCheese(false);
        setIsPlaying(false);
        setCooldown(true);

        cooldownId.current = setTimeout(() => {
            setIsOver({success: false, fail: false, timeout: false});
            setCooldown(false);
        }, 4000);

    };

    // IF THE ATTACKER CATCHES YOU
    const handleFail = () => {
        if (outcomeDecidedRef.current) return;
        outcomeDecidedRef.current = true;
        clearTimeout(outcomeTimeoutRef.current);
        setIsOver({success: false, fail: true, timeout: false});
        endGame();
    }

    // DISPLAYS CHEESE IN RANDOM LOCATION
    const displayCheese = () => {
        const randomTop = Math.floor(Math.random() * 90);
        const randomLeft = Math.floor(Math.random() * 90);

        setCheesePosition({
            top: `${randomTop}%`,
            left: `${randomLeft}%`,
        });

        setCheese(true); 
    };

    // TIME/STAMINA EXTENDS IF THE CURSOR TOUCHES THE CHEESE
    const gotCheese = () => {
        setCheese(false);
        setTimeLeft((prev) => prev + 8);
    }

    /* ========== useEffects ========== */
    useEffect(() => {
        document.title = 'CATCH ME!';
    }, []);

    // FOR ATTACKER SPEED AND TIMER/STAMINA FUNCTIONALITY
    useEffect(() => {
        if (!isPlaying) return;

        const speedId = setInterval(() => {
            speedRef.current += 0.5; // Gradually increases the attacker's speed
        }, 1000);

        const timerId = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : prev));
        }, 1000);

        return () => {
            clearInterval(timerId);
            clearInterval(speedId);
        };
        
    }, [isPlaying]);

    // FOR CHECKING THE OUTCOME
    useEffect(() => {
        if (!isPlaying || outcomeDecidedRef.current) return;

        if (timeLeft >= 100) {
            outcomeDecidedRef.current = true;
            outcomeTimeoutRef.current = setTimeout(() => {
                setIsOver({ success: true, fail: false, timeout: false });
                endGame();
            }, 0);
        } 
        else if (timeLeft <= 0) {
            outcomeDecidedRef.current = true;
            outcomeTimeoutRef.current = setTimeout(() => {
                setIsOver({ success: false, fail: false, timeout: true });
                endGame();
            }, 0);
        }
    }, [isPlaying, timeLeft]);

    // FOR DISPLAY AND DISAPPEAR CHEESE WITHIN GIVEN MILLISECONDS
    useEffect(() => {
        if (!isPlaying) return;

        let showTimeOutId;
        let hideTimeOutId;
        let gap = CHEESE_MS.GAP_START;

        const showCheese = () => {
            displayCheese();
            hideTimeOutId = setTimeout(hideCheese, CHEESE_MS.VISIBLE);
        };

        const hideCheese = () => {
            setCheese(false);
            gap += CHEESE_MS.GAP_GROWTH;
            showTimeOutId = setTimeout(showCheese, gap);
        }

        showTimeOutId = setTimeout(showCheese, gap);

        return () => {
            clearTimeout(showTimeOutId);
            clearTimeout(hideTimeOutId);
        };
    }, [isPlaying, CHEESE_MS.GAP_GROWTH, CHEESE_MS.GAP_START, CHEESE_MS.VISIBLE]);

    // FOR PLAYING SOUND DEPENDING ON THE GAME OUTCOME
    useEffect(() => {
        if (isOver.success) {
            play(successSound);
        }
        else if (isOver.fail) {
            play(failSound);
        }
        else if (isOver.timeout) {
            play(timeoutSound);
        }
    }, [isOver, play]);

    // FOR PRELOADING IMAGES AND SOUNDS 
    useEffect(() => {
        const images = [successImg, failImg, timeoutGif];

        images.forEach((src) => {
            const img = new Image();
            img.src = src;
        });

        preload([successSound, failSound, timeoutSound]);

        return () => {
            clearTimeout(cooldownId.current);
        };
    }, [preload]);

    // FOR MOVEMENT BEHAVIOR FOR BOTH CURSOR AND ATTACKER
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

    return !isOver.fail && !isOver.success && !isOver.timeout ? (
        <div className="d-flex align-items-center justify-content-between flex-column min-vh-100 vw-100 overflow-hidden" 
            style={{backgroundImage: `url(${darkWall})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'}}>
            {isPlaying ? <p className="text-center display-3 text-light"  style={{ fontFamily: "'Courier New', monospace", userSelect: 'none' }}>{timeLeft}</p> 
                : <>
                    <HomeButton inverse={true} />

                    <div className="text-center text-light" style={{ fontFamily: "'Courier New', monospace", userSelect: 'none' }}>
                        <p className="display-3 mt-5">CATCH ME!</p>
                        <p className="fs-3">*beta*</p>
                    </div>
                </>}
                
            {isPlaying || cooldown ? <></> :
                <>
                    <p className="position-fixed start-50 translate-middle text-center text-light mt-5" style={{ fontFamily: "'Courier New', monospace", userSelect: 'none', top: '32%' }}>
                        Place your cursor/pointer here :) <br />
                        | <br />
                        V
                    </p>

                    <ToolTip label='Instruction' 
                        description='Using your cursor/pointer, you need to get cheese that pops out randomly to reach the stamina of 100 while being chased by an attacker and depleting your stamina (timer) at the same time, or else. . .'
                        inverse={true}
                    />
                </>
            }

            <div className="position-fixed top-50 start-50 translate-middle p-3 rounded-pill bg-primary bg-gradient border border-3 border-light" hidden={isPlaying || cooldown} onPointerEnter={startGame}><Play /></div>
            

            {/* Removes once the game is over */}
            {
                isPlaying &&
                <div className="position-fixed p-1 top-0 start-0 bg-danger rounded-pill bg-gradient shadow-lg"
                    ref={divRef}
                    onPointerEnter={handleFail}
                    style={{
                        width: '50px',
                        height: '50px',
                        display: isVisible ? 'block' : 'none',
                        // pointerEvents: 'none',
                        willChange: 'transform',
                        //transition: `transform 0.1s ease-out`,
                        transform: 'translate(-50%, -50%)'
                    }}>
                        <div className="d-flex justify-content-center align-items-center h-100 w-100">
                            <Skull width={45} height={45} color="white" colorInterpolation="blue"/>
                        </div>
                        
                </div>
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
        </div>
    )
    : 
    (   <div className="d-flex align-items-center justify-content-center flex-column min-vh-100 vw-100 overflow-hidden" 
                    style={{backgroundImage: `url(${isOver.success ? successImg : (isOver.fail ? failImg : timeoutGif)})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'}}></div>
    );
}

export default CatchMe;