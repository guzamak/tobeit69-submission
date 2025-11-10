import { useState, useEffect } from "react";
import { deadline } from "@/lib/time";

export const useCountDown = () => {
  const [timeLeft, setTimeLeft] = useState(getCountDown());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getCountDown());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return timeLeft;
};

export const getCountDown = () => {
  const now = Date.now();
  const diff = deadline - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
};