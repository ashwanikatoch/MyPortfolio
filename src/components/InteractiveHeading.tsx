import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import type { LucideIcon } from 'lucide-react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function useHeadingInteraction() {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [activationCount, setActivationCount] = useState(0);

  const active = hovered || pinned;

  const triggerProps = {
    onPointerEnter: (e: React.PointerEvent<HTMLButtonElement>) => {
      if (e.pointerType === 'mouse') {
        setHovered(true);
        setActivationCount((c) => c + 1);
      }
    },
    onPointerLeave: (e: React.PointerEvent<HTMLButtonElement>) => {
      if (e.pointerType === 'mouse') {
        setHovered(false);
      }
    },
    onClick: () => {
      setPinned((prev) => {
        const next = !prev;
        if (next) {
          setActivationCount((c) => c + 1);
        }
        return next;
      });
    },
    'aria-pressed': active,
  };

  return { active, activationCount, triggerProps };
}

interface HeadingTriggerRowProps {
  icon: LucideIcon;
  label: string;
  active: boolean;
  triggerProps: ReturnType<typeof useHeadingInteraction>['triggerProps'];
  theme?: 'light' | 'dark';
  labelClassName?: string;
  className?: string;
}

export function HeadingTriggerRow({
  icon: Icon,
  label,
  active,
  triggerProps,
  theme = 'light',
  labelClassName,
  className = 'mb-4',
}: HeadingTriggerRowProps) {
  const isDark = theme === 'dark';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <button
        type="button"
        aria-label={`Animate ${label.toLowerCase()} heading and text`}
        title="Hover or tap to animate"
        {...triggerProps}
        className={`w-8 h-8 shrink-0 border flex items-center justify-center transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D52E2E] ${
          active
            ? 'border-[#D52E2E] bg-[#D52E2E] text-[#F3F1EA]'
            : isDark
              ? 'border-[#F3F1EA]/30 bg-transparent text-[#D52E2E] hover:border-[#D52E2E]'
              : 'border-[#171717]/25 bg-transparent text-[#D52E2E] hover:border-[#D52E2E]'
        }`}
      >
        <motion.span
          animate={{
            scale: active ? 1.08 : 1,
            rotate: active ? 6 : 0,
          }}
          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          className="inline-flex items-center justify-center"
        >
          <Icon className="w-3.5 h-3.5" aria-hidden="true" />
        </motion.span>
      </button>

      <motion.span
        animate={{ width: active ? 28 : 16 }}
        transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
        className="inline-block h-[2px] bg-[#D52E2E] shrink-0"
        aria-hidden="true"
      />

      <motion.span
        animate={{ x: active ? 4 : 0 }}
        transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
        className={
          labelClassName ??
          `font-mono-label text-xs tracking-[0.18em] uppercase font-semibold ${
            isDark ? 'text-[#D52E2E]' : 'text-[#D52E2E]'
          }`
        }
      >
        {label}
      </motion.span>
    </div>
  );
}

interface AnimatedHeadingLineProps {
  children: ReactNode;
  active: boolean;
  shiftX?: number;
  delay?: number;
  className?: string;
}

export function AnimatedHeadingLine({
  children,
  active,
  shiftX = 8,
  delay = 0,
  className = 'block',
}: AnimatedHeadingLineProps) {
  return (
    <motion.span
      animate={{ x: active ? shiftX : 0 }}
      transition={{ duration: 0.45, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.span>
  );
}

interface AnimatedAssociatedTextProps {
  children: ReactNode;
  active: boolean;
  activationCount: number;
  className?: string;
}

export function AnimatedAssociatedText({
  children,
  active,
  activationCount,
  className = '',
}: AnimatedAssociatedTextProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        key={active ? `active-${activationCount}` : 'rest'}
        initial={active ? { x: -16, opacity: 0.35 } : false}
        animate={{ x: active ? 6 : 0, opacity: 1 }}
        transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
