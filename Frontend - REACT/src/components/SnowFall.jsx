import React, { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

const SnowFall = ({ 
  snowflakeCount = 50, 
  className = '',
  intensity = 'medium', // 'light', 'medium', 'heavy'
  enabled = true
}) => {
  const [snowflakes, setSnowflakes] = useState([]);

  // Configure intensity levels
  const intensityConfig = {
    light: { count: 30, speed: 0.5, size: 0.8 },
    medium: { count: 50, speed: 1, size: 1 },
    heavy: { count: 80, speed: 1.5, size: 1.2 }
  };

  const config = intensityConfig[intensity] || intensityConfig.medium;

  // Different snowflake characters for variety
  const snowflakeChars = ['❄', '❅', '❆', '•', '·', '❋', '❉', '❊'];

  const generateSnowflakes = useCallback(() => {
    const newSnowflakes = Array.from({ length: config.count }, (_, index) => ({
      id: index,
      x: Math.random() * 100,
      y: Math.random() * 0.5, // Start from top half of screen
      size: (Math.random() * 0.8 + 0.2) * config.size,
      duration: (Math.random() * 10 + 10) / config.speed,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.6 + 0.4,
      char: snowflakeChars[Math.floor(Math.random() * snowflakeChars.length)],
      sway: Math.random() * 2 - 1, // Random sway factor
      rotation: Math.random() * 360 // Random initial rotation
    }));
    setSnowflakes(newSnowflakes);
  }, [config.count, config.speed, config.size]);

  useEffect(() => {
    if (!enabled) {
      setSnowflakes([]);
      return;
    }

    // Generate initial snowflakes
    generateSnowflakes();

    // Regenerate snowflakes every 20 seconds for continuous effect
    const interval = setInterval(generateSnowflakes, 20000);

    return () => clearInterval(interval);
  }, [enabled, generateSnowflakes]);

  if (!enabled) return null;

  return (
    <div className={`fixed inset-0 pointer-events-none z-0 overflow-hidden ${className}`}>
      {snowflakes.map((snowflake) => (
        <motion.div
          key={snowflake.id}
          className="absolute text-white/90 select-none"
          style={{
            left: `${snowflake.x}%`,
            top: `${snowflake.y}%`,
            fontSize: `${snowflake.size * 8}px`,
            opacity: snowflake.opacity,
            filter: 'drop-shadow(0 0 3px rgba(255, 255, 255, 0.4))',
            transform: `rotate(${snowflake.rotation}deg)`
          }}
          animate={{
            y: ['0vh', '100vh'],
            x: [0, snowflake.sway * 25],
            rotate: [snowflake.rotation, snowflake.rotation + 360],
            opacity: [snowflake.opacity, 0],
            scale: [1, 0.8]
          }}
          transition={{
            duration: snowflake.duration,
            delay: snowflake.delay,
            ease: 'linear',
            repeat: Infinity,
            repeatDelay: 0
          }}
        >
          {snowflake.char}
        </motion.div>
      ))}
    </div>
  );
};

export default SnowFall;
