"use client";
import { useEffect, useState } from "react";

type TimerProps = {
  duration: number; // seconds
  onTimeUp: () => void;
};

export default function Timer({ duration, onTimeUp }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, onTimeUp]);

  const radius = 25;
  const circumference = 2 * Math.PI * radius;
  const progress = timeLeft / duration;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="relative">
      <svg className="w-16 h-16">
        {/* background circle */}
        <circle
          cx="32"
          cy="32"
          r={radius}
          stroke="#E5E7EB"
          strokeWidth="8"
          fill="transparent"
        />

        {/* progress circle */}
        <circle
          cx="32"
          cy="32"
          r={radius}
          stroke="#2563EB"
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          // strokeLinecap="round"
          className="transition-all duration-1000"
        />
      </svg>

      {/* center text */}
      <div className="absolute inset-0 flex items-center justify-center text-xs">
        {timeLeft}:00
      </div>
    </div>
  );
}
