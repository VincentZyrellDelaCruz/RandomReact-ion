import { useEffect, useState } from 'react';

function useBattery() {

    const [batteryInfo, setBatteryInfo] = useState({
        level: null,
        charging: null,
        supported: true
    });

    useEffect(() => {
        if(!('getBattery' in navigator)) {
            setBatteryInfo((prev) => ({...prev, supported: false}));
            return;
        }

        let batteryInstance = null;

        const updateBatteryStatus = (battery) => {
            setBatteryInfo({
                level: Math.round(battery.level * 100),
                charging: battery.charging,
                supported: true
            });
        };

        navigator.getBattery().then((battery) => {
            batteryInstance = battery;
            updateBatteryStatus(battery);

            battery.addEventListener('levelchange', () => updateBatteryStatus(battery));
            battery.addEventListener('chargingchange', () => updateBatteryStatus(battery));
        });

        return () => {
            if (batteryInstance) {
                batteryInstance.removeEventListener('levelchange', () => updateBatteryStatus(batteryInstance));
                batteryInstance.removeEventListener('chargingchange', () => updateBatteryStatus(batteryInstance));
            }
        }
    }, []);

    return batteryInfo;
}

export {useBattery};