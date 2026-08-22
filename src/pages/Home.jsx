import bgImage from '../assets/macos.jpg';
import timerIcon from '../assets/timer.webp';
import chaseIcon from '../assets/chase-icon.webp';
import safariIcon from '../assets/safari-icon.jpg'; 
import Icon from '../components/Icon';
import { Battery, BatteryCharging } from 'lucide-react';
import { useBattery } from '../hooks/useBattery';

function Home() {

    const { level, charging, supported } = useBattery();

    const now = new Date();

    const time = now.toLocaleTimeString('en-PH', {hour: 'numeric', minute: '2-digit', hour12: true});

    const date = {
        month: now.toLocaleDateString('en-PH', {month: 'short'}),
        day: now.getDate(),
        dayName: now.toLocaleDateString('en-PH', {weekday: 'short'}),
    };

    const apps = [
        {
            id: 1,
            image: timerIcon,
            title: 'Timer',
            alt: 'timer-icon',
            url: '/timer'
        },
        {
            
            id: 2,
            image: chaseIcon,
            title: 'Chase Cursor',
            alt: 'chase-icon',
            url: '/catch-me'
        },
        {
            
            id: 3,
            image: safariIcon,
            title: 'Safari',
            alt: 'safari-icon',
            url: '/'
        },
        {
            
            id: 4,
            image: safariIcon,
            title: 'Safari',
            alt: 'safari-icon',
            url: '/'
        },
    ]
    
    return (
        <div className="d-flex align-items-center justify-content-between flex-column min-vh-100 vw-100 overflow-hidden" 
            style={{backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'}}>
                <div className="position-absolute p-1 bg-dark vw-100 overflow-hidden">
                    <div className="row justify-content-between text-light mx-3">
                        <div className="col d-flex justify-content-start" style={{userSelect: 'none'}}>
                            <span>{time} ● {date.dayName} {date.month} {date.day}</span>
                        </div>
                        <div className="col d-flex justify-content-end" style={{userSelect: 'none'}}>
                            <span className='me-1'>{ !supported ? '100%' : (level !== null ? `${level}%` : 'Loading...') }</span>
                            { charging ? <BatteryCharging /> : <Battery />}
                        </div>
                    </div>
                </div>

                <div className="row my-5 d-flex justify-content-between vw-100">
                    {
                        apps.map(app => (
                            <div key={app.id} className="col-2 mx-3 mx-md-0"><Icon image={app.image} title={app.title} alt={app.alt} url={app.url} /></div>
                        ))
                    }
                </div>

                <div className="my-5 p-3 p-md-3 w-75 justify-content-center rounded-5" style={{
                    background: 'rgba(255, 255, 255, 0.20)',
                    backdropFilter: 'blur(10px) saturate(128%)',
                    WebkitBackdropFilter: 'blur(10px) saturate(128%)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.25)',
                }}>
                    <div className="row gap-0 gap-md-3 d-flex justify-content-center ">
                        <div className="col-2 mx-3 mx-md-0"><Icon image={timerIcon} title='Timer' alt='timer-icon' url='/timer' hideTitle={true} /></div>
                        <div className="col-2 mx-3 mx-md-0"><Icon image={chaseIcon} title='Chase Cursor' alt='chase-icon' url='/catch-me' hideTitle={true} /></div>
                        <div className="col-2 mx-3 mx-md-0"><Icon image={safariIcon} title='Safari' alt='safari-icon' url='/' hideTitle={true} /></div>
                        <div className="col-2 mx-3 mx-md-0"><Icon image={safariIcon} title='Safari' alt='safari-icon' url='/' hideTitle={true} /></div>
                    </div>
                </div>
        </div>
    );
}

export default Home;