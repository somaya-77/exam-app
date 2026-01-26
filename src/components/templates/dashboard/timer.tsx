'use client';

import { useEffect, useState } from "react";

export default function Timer({ duration, onTimeUp }) {

    console.log("duration",duration)
    const [timeLeft, setTimeLeft] = useState<Number>(25);
    useEffect(() => {
        if (timeLeft <= 0) {
            onTimeUp();
            return;
        }

        const timerId = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timerId);
    }, [timeLeft]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    return (
        <span className="font-bold">{formatTime(timeLeft)}</span>
    )
}