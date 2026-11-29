import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export const MagneticWrapper: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  strength = 0.25,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  strength = 7,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springRotateX = useSpring(rotateX, { stiffness: 200, damping: 22 });
  const springRotateY = useSpring(rotateY, { stiffness: 200, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * strength);
    rotateY.set(px * strength);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformPerspective: 1100,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ scale: 1.012 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const KineticMarquee: React.FC = () => {
  const items = [
    'FULL-STACK DEVELOPMENT',
    'FLUTTER MOBILE & DESKTOP',
    'E-COMMERCE PLATFORMS',
    'GST BILLING & ERP',
    'REACT & NEXT.JS',
    'PRESIDENT · IEI CSE CHAPTER',
  ];

  return (
    <div
      aria-hidden="true"
      className="w-full border-t-2 border-outline bg-on-surface text-surface overflow-hidden py-2.5 sm:py-3 select-none"
    >
      <motion.div
        className="flex w-max items-center gap-6 sm:gap-10"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: 24,
        }}
      >
        {[...items, ...items].map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-6 sm:gap-10 shrink-0">
            <span className="font-mono text-label-sm sm:text-label-md tracking-wider uppercase whitespace-nowrap">
              {label}
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-primary border border-surface shrink-0" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export const CustomCursor: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 500, damping: 35 });
  const smoothY = useSpring(cursorY, { stiffness: 500, damping: 35 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      if (target && target.closest('a, button, [role="button"], [role="tab"], input, select, textarea')) {
        setHoveringInteractive(true);
      } else {
        setHoveringInteractive(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[60] hidden lg:block -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-outline mix-blend-normal"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      animate={{
        width: hoveringInteractive ? 36 : 16,
        height: hoveringInteractive ? 36 : 16,
        backgroundColor: hoveringInteractive ? 'rgba(255, 212, 0, 0.35)' : 'rgba(255, 212, 0, 0.85)',
      }}
      transition={{ duration: 0.15 }}
    />
  );
};
