import { useEffect, useRef, useState } from 'react';
import '../../index.css';

type ShinyTextProps = {
  text: string;
  disabled?: boolean;
  speed?: number;
  delay?: number;
  className?: string;
};

const ShinyText = ({ text, disabled = false, speed = 5, delay = 0, className = '' }: ShinyTextProps) => {
  const [animationKey, setAnimationKey] = useState(0);
  const [isWaiting, setIsWaiting] = useState(false);
  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== undefined) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const restartAnimation = () => {
    if (disabled) return;

    setIsWaiting(true);
    timeoutRef.current = window.setTimeout(() => {
      setIsWaiting(false);
      setAnimationKey((key) => key + 1);
    }, delay * 1000);
  };

  return (
    <div
      key={animationKey}
      className={`shiny-text ${disabled || isWaiting ? 'disabled' : ''} ${className}`}
      onAnimationEnd={restartAnimation}
      style={{ animationDuration: `${speed}s` }}
    >
      {text}
    </div>
  );
};

export default ShinyText;
