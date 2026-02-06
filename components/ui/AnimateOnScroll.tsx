import React, { useEffect, useRef, useState } from 'react';

interface AnimateOnScrollProps {
  children: React.ReactNode;
  animation?: 'fade-up' | 'fade-in' | 'fade-left' | 'fade-right';
  delay?: number; // in ms
  className?: string;
}

const AnimateOnScroll: React.FC<AnimateOnScrollProps> = ({ 
  children, 
  animation = 'fade-up', 
  delay = 0,
  className = ''
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  const getAnimationClass = () => {
    if (!isVisible) return 'opacity-0 translate-y-8'; // Initial state
    
    // Tailwind specific animation classes defined in index.html config
    switch (animation) {
      case 'fade-up': return 'animate-fade-up';
      case 'fade-in': return 'animate-fade-in';
      default: return 'animate-fade-up';
    }
  };

  const style = {
    animationDelay: `${delay}ms`,
    transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
  };

  return (
    <div 
      ref={ref} 
      className={`${className} ${getAnimationClass()}`}
      style={isVisible ? style : {}}
    >
      {children}
    </div>
  );
};

export default AnimateOnScroll;