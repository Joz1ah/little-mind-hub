import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const ThemeSwitcher = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { theme, toggleTheme } = useTheme();
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const container = document.getElementById('theme-switcher-container');
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) / 30;
      const deltaY = (e.clientY - centerY) / 30;

      setMousePosition({ x: deltaX, y: deltaY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      id="theme-switcher-container"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="relative w-full h-full flex items-center justify-center cursor-pointer"
      onClick={toggleTheme}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <motion.div
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        transition={{ type: 'spring', stiffness: 150, damping: 15 }}
        className="relative"
      >
        {/* Speech Bubble - ALWAYS WHITE and CLOSER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ 
            opacity: showTooltip ? 1 : 0, 
            scale: showTooltip ? 1 : 0.8,
            y: showTooltip ? -10 : 10
          }}
          transition={{ duration: 0.3 }}
          className="absolute -top-20 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none"
        >
          <div className="relative bg-white px-5 py-3 rounded-2xl shadow-2xl border-2 border-button-blue">
            <p className="text-gray-800 font-bold text-base whitespace-nowrap">
              Click me to change theme! 👋
            </p>
            {/* Speech bubble tail */}
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
              <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-t-[12px] border-l-transparent border-r-transparent border-t-white" />
            </div>
          </div>
        </motion.div>

        <svg
          viewBox="0 0 200 200"
          className="w-full h-full max-w-[320px] max-h-[320px] sm:max-w-[280px] sm:max-h-[280px] md:max-w-[320px] md:max-h-[320px]"
          style={{ filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.2))' }}
        >
          {theme === 'dark' ? (
            // Moon with stars
            <g>
              {/* Moon */}
              <motion.circle
                cx="100"
                cy="100"
                r="60"
                fill="#FFE5B4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
              />
              <circle cx="80" cy="90" r="10" fill="#FFD98E" opacity="0.5" />
              <circle cx="115" cy="80" r="8" fill="#FFD98E" opacity="0.5" />
              <circle cx="90" cy="120" r="6" fill="#FFD98E" opacity="0.5" />
              
              {/* Cute face */}
              <circle cx="85" cy="95" r="4" fill="#333" />
              <circle cx="115" cy="95" r="4" fill="#333" />
              <path
                d="M 85 110 Q 100 120 115 110"
                stroke="#333"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
              
              {/* Stars */}
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '100px 100px' }}
              >
                <path d="M 40 50 L 43 58 L 51 58 L 45 63 L 48 71 L 40 66 L 32 71 L 35 63 L 29 58 L 37 58 Z" fill="#FFE5B4" />
                <path d="M 160 55 L 163 63 L 171 63 L 165 68 L 168 76 L 160 71 L 152 76 L 155 68 L 149 63 L 157 63 Z" fill="#FFE5B4" />
                <path d="M 150 145 L 153 153 L 161 153 L 155 158 L 158 166 L 150 161 L 142 166 L 145 158 L 139 153 L 147 153 Z" fill="#FFE5B4" />
              </motion.g>
            </g>
          ) : (
            // Sun with clouds
            <g>
              {/* Sun */}
              <motion.circle
                cx="100"
                cy="100"
                r="50"
                fill="#FFD700"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              
              {/* Sun rays */}
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '100px 100px' }}
              >
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
                  const rad = (angle * Math.PI) / 180;
                  const x1 = 100 + Math.cos(rad) * 60;
                  const y1 = 100 + Math.sin(rad) * 60;
                  const x2 = 100 + Math.cos(rad) * 75;
                  const y2 = 100 + Math.sin(rad) * 75;
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#FFD700"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  );
                })}
              </motion.g>
              
              {/* Cute face */}
              <circle cx="85" cy="95" r="4" fill="#333" />
              <circle cx="115" cy="95" r="4" fill="#333" />
              <path
                d="M 85 110 Q 100 120 115 110"
                stroke="#333"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
              
              {/* Cute clouds */}
              <motion.g
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <circle cx="30" cy="100" r="18" fill="white" opacity="0.9" />
                <circle cx="48" cy="100" r="15" fill="white" opacity="0.9" />
                <circle cx="38" cy="88" r="12" fill="white" opacity="0.9" />
              </motion.g>
              
              <motion.g
                animate={{ x: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                <circle cx="170" cy="110" r="15" fill="white" opacity="0.9" />
                <circle cx="185" cy="110" r="12" fill="white" opacity="0.9" />
                <circle cx="177" cy="98" r="10" fill="white" opacity="0.9" />
              </motion.g>
            </g>
          )}
        </svg>
      </motion.div>
    </motion.div>
  );
};

export default ThemeSwitcher;
