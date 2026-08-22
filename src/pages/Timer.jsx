import { useEffect, useRef, useState } from "react";
import HomeButton from "../components/HomeButton";

function Timer() {
    const [isRunning, setIsRunning] = useState(false);
    const [elapsedTime, setElapsedTime] = useState(0);
    const intervalIdRef = useRef(null);
    const startTimeRef = useRef(0);

    useEffect(() => {
        document.title = 'My Timer';
    }, []);

    useEffect(() => {
        if (isRunning) {
            intervalIdRef.current = setInterval(() => {
                setElapsedTime(Date.now() - startTimeRef.current);
            }, 10);
        }

        return () => clearInterval(intervalIdRef.current);
    }, [isRunning]);

    const startTimer = () => {
        if (!isRunning) {
            startTimeRef.current = Date.now() - elapsedTime;
            setIsRunning(true);
        }
        else {
            setIsRunning(false);
        }
    }; 

    const resetTimer = () => {
        setElapsedTime(0);
        setIsRunning(false);
    };

    const formatTime = () => {
        const minutes = String(Math.floor(elapsedTime / (1000 * 60) % 60)).padStart(2, '0');
        const seconds = String(Math.floor(elapsedTime / (1000) % 60)).padStart(2, '0');
        const milliseconds = String(Math.floor((elapsedTime % 1000) / 10)).padStart(2, '0');

        return `${minutes}:${seconds}:${milliseconds}`;
    };

    return (
        <>
            <HomeButton />

            <div className="d-flex align-items-center justify-content-center min-vh-100">
                <div className="p-4 shadow-lg w-50">
                    <div className="text-center display-4 fw-bold p-3 my-3 border border-3 border-dark rounded-pill">
                        {formatTime()}
                    </div>
                    <div className="row gx-3 gy-2">
                        <div className="col-sm">
                            <button className={`btn w-100 rounded-pill ${isRunning ? 'btn-danger' : 'btn-primary'}`} 
                                onClick={startTimer}>
                                    {isRunning ? 'Stop' : 'Start'}
                            </button>
                        </div>
                        <div className="col-sm">
                            <button className="btn btn-secondary w-100 rounded-pill" disabled={elapsedTime <= 0} 
                                onClick={resetTimer}>
                                    Reset
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
    
}

export default Timer;