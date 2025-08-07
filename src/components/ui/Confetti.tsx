import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Confetti = () => {
  const [particles, setParticles] = useState<Array<{ id: number; style: any }>>([]);

  useEffect(() => {
    // Generate 100 confetti particles with random properties
    const newParticles = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      style: {
        x: Math.random() * 1000 - 500,
        y: Math.random() * 1000 - 500,
        rotate: Math.random() * 360,
        scale: Math.random() * 0.5 + 0.5,
        color: `hsl(${Math.random() * 360}, 100%, 50%)`,
        delay: Math.random() * 0.5,
      },
    }));
    setParticles(newParticles);

    // Auto-remove after animation completes
    const timer = setTimeout(() => {
      setParticles([]);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {particles.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="w-2 h-2 absolute rounded-full"
              style={{
                backgroundColor: particle.style.color,
                left: '50%',
                top: '50%',
              }}
              initial={{
                opacity: 0,
                x: 0,
                y: 0,
                rotate: 0,
                scale: 0,
              }}
              animate={{
                opacity: [0, 1, 0],
                x: particle.style.x,
                y: particle.style.y,
                rotate: particle.style.rotate,
                scale: [0, particle.style.scale, 0],
              }}
              transition={{
                duration: 3,
                delay: particle.style.delay,
                ease: 'easeOut',
                times: [0, 0.5, 1],
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
};

export default Confetti;