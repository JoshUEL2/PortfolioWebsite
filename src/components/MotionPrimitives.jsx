import { useState, useRef, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion
} from 'framer-motion';
import { Search, X } from 'lucide-react';
import { EASE_OUT, SPRING_TACTILE, SPRING_GENIE } from '../utils/motionConstants';

/**
 * 1. Edge Glow: Rotating @property conic border during active/loading states
 *    plus subtle pointer-tracking radial spotlight glow tinted to accentColor.
 */
export function EdgeGlowFrame({
  children,
  accentColor = '#38bdf8',
  active = false,
  pointerGlow = true,
  className = ''
}) {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [hovered, setHovered] = useState(false);

  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${accentColor}26, transparent 70%)`;
  const borderSpotlight = useMotionTemplate`radial-gradient(220px circle at ${mouseX}px ${mouseY}px, ${accentColor}99, transparent 70%)`;

  const handleMouseMove = (e) => {
    if (!pointerGlow || shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => pointerGlow && setHovered(true)}
      onMouseLeave={() => pointerGlow && setHovered(false)}
      className={`relative rounded-xl ${className}`}
      style={{ '--edge-color': accentColor }}
    >
      {/* Pointer-tracking ambient interior wash */}
      {pointerGlow && !shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 rounded-[inherit] pointer-events-none z-0 transition-opacity duration-300"
          style={{
            background: spotlightBg,
            opacity: hovered ? 1 : 0
          }}
        />
      )}

      {/* Pointer-tracking hairline rim illumination */}
      {pointerGlow && !shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 rounded-[inherit] pointer-events-none z-20 p-px transition-opacity duration-300"
          style={{
            background: borderSpotlight,
            opacity: hovered ? 1 : 0,
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude'
          }}
        />
      )}

      {/* Active / loading rotating conic edge glow */}
      {active && !shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="edge-glow-ring z-30 opacity-90"
        />
      )}

      {children}
    </div>
  );
}

/**
 * 2. Arc Paths: Items travel along a gentle parabolic arc instead of a stiff straight slide.
 */
export function ArcSwap({ itemKey, children, direction = 1, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={itemKey}
        initial={{
          opacity: 0,
          x: direction * 22,
          y: 12,
          scale: 0.98
        }}
        animate={{
          opacity: 1,
          x: 0,
          y: [12, -8, 0],
          scale: 1
        }}
        exit={{
          opacity: 0,
          x: -direction * 16,
          y: [0, -5, 10],
          scale: 0.985
        }}
        transition={{
          duration: 0.28,
          ease: EASE_OUT,
          y: { duration: 0.32, times: [0, 0.45, 1], ease: EASE_OUT }
        }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * 3. Squash & Stretch: Weighted pill toggle switch with realistic stretch on toggle/press.
 */
export function SquashToggle({
  checked,
  onChange,
  ariaLabel,
  title,
  checkedIcon,
  uncheckedIcon,
  accentColor = '#38bdf8'
}) {
  const shouldReduceMotion = useReducedMotion();
  const [stretching, setStretching] = useState(false);

  const handleClick = () => {
    setStretching(true);
    onChange?.();
    window.setTimeout(() => setStretching(false), 180);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      title={title}
      onClick={handleClick}
      className="relative inline-flex h-7 w-12 items-center rounded-full border border-white/15 bg-white/[0.06] p-0.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 shrink-0"
      style={
        checked
          ? { backgroundColor: `${accentColor}33`, borderColor: `${accentColor}80` }
          : undefined
      }
    >
      <motion.span
        layout
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scaleX: stretching ? 1.24 : 1,
                scaleY: stretching ? 0.84 : 1
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                layout: { type: 'spring', stiffness: 520, damping: 24, mass: 0.7 },
                scaleX: { duration: 0.16, ease: EASE_OUT },
                scaleY: { duration: 0.16, ease: EASE_OUT }
              }
        }
        className={`flex h-5 w-5 items-center justify-center rounded-full shadow-md ${
          checked ? 'ml-auto bg-white text-slate-950' : 'mr-auto bg-slate-500/80 text-white'
        }`}
      >
        <BlurIconSwap iconKey={checked ? 'on' : 'off'}>
          {checked ? checkedIcon : uncheckedIcon}
        </BlurIconSwap>
      </motion.span>
    </button>
  );
}

/**
 * Shared-layout spring pill for segmented switches & tabs.
 */
export function TactileTabPill({ layoutId, accentColor = '#38bdf8', className = '' }) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.div
      layoutId={layoutId}
      transition={shouldReduceMotion ? { duration: 0 } : SPRING_TACTILE}
      className={`absolute inset-0 rounded-lg pointer-events-none ${className}`}
      style={{
        backgroundColor: `${accentColor}26`,
        border: `1px solid ${accentColor}70`
      }}
    />
  );
}

/**
 * 4. Text Morph: Smooth blur-and-slide transition between text states.
 */
export function MorphText({ textKey, children, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <span className={className}>{children}</span>;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={textKey}
        initial={{ opacity: 0, y: 5, filter: 'blur(4px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -5, filter: 'blur(4px)' }}
        transition={{ duration: 0.18, ease: EASE_OUT }}
        className={`inline-block ${className}`}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}

/**
 * 5. Stagger: Sequential mount / key-change reveal (never whileInView opacity:0).
 */
export function StaggerGroup({ children, className = '', staggerDelay = 0.045, groupKey }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      key={groupKey}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 10 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.24, ease: EASE_OUT }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 6. Genie Effect: Gentle funnel-like open/close anchored toward bottom center.
 */
export function GenieModalShell({ children, className = '', onClick, innerRef }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div ref={innerRef} onClick={onClick} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={innerRef}
      onClick={onClick}
      style={{ transformOrigin: '50% 100%' }}
      initial={{ opacity: 0, scaleX: 0.88, scaleY: 0.78, y: 44, filter: 'blur(6px)' }}
      animate={{ opacity: 1, scaleX: 1, scaleY: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scaleX: 0.82, scaleY: 0.68, y: 56, filter: 'blur(8px)' }}
      transition={SPRING_GENIE}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 7. Icon Swap: Blurred-to-sharp crossfade between two icons in one slot.
 */
export function BlurIconSwap({ iconKey, children, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <span className={`inline-flex items-center justify-center ${className}`}>{children}</span>;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={iconKey}
        initial={{ opacity: 0, scale: 0.6, filter: 'blur(5px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, scale: 0.6, filter: 'blur(5px)' }}
        transition={{ duration: 0.16, ease: EASE_OUT }}
        className={`inline-flex items-center justify-center ${className}`}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}

/**
 * 8. Odometer: Digit-by-digit spring reel rolling vertically through 0–9.
 */
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function OdometerDigit({ digit, shouldReduceMotion }) {
  if (shouldReduceMotion) {
    return <span className="tabular-nums">{digit}</span>;
  }

  return (
    <span className="relative inline-block h-[1.15em] overflow-hidden align-bottom tabular-nums">
      <motion.span
        initial={{ y: '0%' }}
        animate={{ y: `-${digit * 10}%` }}
        transition={{ type: 'spring', stiffness: 220, damping: 26, mass: 0.9 }}
        className="flex flex-col leading-[1.15em]"
      >
        {DIGITS.map((n) => (
          <span key={n} className="h-[1.15em] flex items-center justify-center">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function OdometerNumber({ value, className = '' }) {
  const shouldReduceMotion = useReducedMotion();
  const str = String(value);

  return (
    <span className={`inline-flex items-baseline tabular-nums ${className}`} aria-label={str}>
      {str.split('').map((ch, idx) =>
        ch >= '0' && ch <= '9' ? (
          <OdometerDigit key={`${idx}-digit`} digit={Number(ch)} shouldReduceMotion={shouldReduceMotion} />
        ) : (
          <span key={`${idx}-${ch}`} aria-hidden="true">
            {ch}
          </span>
        )
      )}
    </span>
  );
}

/**
 * 9. Icon to Search Bar: Morphing search icon button into an expanded input field.
 */
export function MorphSearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search projects...',
  defaultExpanded = false,
  className = '',
  expandedWidth = 'w-52 sm:w-64'
}) {
  const [expanded, setExpanded] = useState(defaultExpanded || Boolean(value));
  const inputRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (expanded) {
      inputRef.current?.focus();
    }
  }, [expanded]);

  const handleClose = () => {
    if (value) {
      onChange?.('');
      inputRef.current?.focus();
    } else {
      setExpanded(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit(value);
  };

  return (
    <motion.form
      layout={!shouldReduceMotion}
      onSubmit={handleFormSubmit}
      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
      className={`relative flex items-center rounded-lg border transition-colors ${
        expanded
          ? `${expandedWidth} bg-[#10141d] border-sky-400/50 px-2.5 py-1.5`
          : 'w-9 h-9 justify-center bg-white/[0.04] hover:bg-white/[0.1] border-white/10'
      } ${className}`}
    >
      <button
        type="button"
        onClick={() => (expanded ? inputRef.current?.focus() : setExpanded(true))}
        aria-label={expanded ? 'Search input' : 'Open search bar'}
        className="flex items-center justify-center text-slate-300 hover:text-white cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
      >
        <Search className="w-4 h-4" />
      </button>

      {expanded && (
        <>
          <motion.input
            ref={inputRef}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.14 }}
            type="text"
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                if (value) onChange?.('');
                else setExpanded(false);
              }
            }}
            placeholder={placeholder}
            aria-label={placeholder}
            className="w-full bg-transparent text-xs sm:text-sm text-white placeholder:text-[#848e9f] focus:outline-none ml-2 mr-1"
          />
          <button
            type="button"
            onClick={handleClose}
            aria-label={value ? 'Clear search' : 'Close search'}
            className="text-[#848e9f] hover:text-white cursor-pointer shrink-0 p-0.5"
          >
            <BlurIconSwap iconKey={value ? 'clear' : 'close'}>
              <X className="w-3.5 h-3.5" />
            </BlurIconSwap>
          </button>
        </>
      )}
    </motion.form>
  );
}

/**
 * 10. Ring to Checkbox: Loading ring morphs into a drawn SVG checkmark on action.
 */
export function RingToCheckButton({
  onClick,
  children,
  doneLabel = 'Done',
  icon = null,
  type = 'button',
  className = '',
  style,
  ariaLabel
}) {
  const [phase, setPhase] = useState('idle'); // 'idle' | 'ring' | 'check'
  const timersRef = useRef([]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const handleTrigger = (e) => {
    onClick?.(e);
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];

    if (shouldReduceMotion) {
      setPhase('check');
      timersRef.current.push(window.setTimeout(() => setPhase('idle'), 2000));
      return;
    }

    setPhase('ring');
    timersRef.current.push(window.setTimeout(() => setPhase('check'), 260));
    timersRef.current.push(window.setTimeout(() => setPhase('idle'), 2400));
  };

  return (
    <motion.button
      type={type}
      onClick={handleTrigger}
      aria-label={ariaLabel}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
      transition={{ duration: 0.12, ease: EASE_OUT }}
      style={style}
      className={`inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${className}`}
    >
      <span className="inline-flex items-center justify-center w-4 h-4 shrink-0">
        <AnimatePresence mode="wait" initial={false}>
          {phase === 'ring' ? (
            <motion.svg
              key="ring"
              viewBox="0 0 20 20"
              className="w-4 h-4"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1, rotate: 360 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{
                duration: 0.25,
                rotate: { duration: 0.55, ease: 'linear', repeat: Infinity }
              }}
            >
              <circle
                cx="10"
                cy="10"
                r="7.5"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.25"
                strokeWidth="2.2"
              />
              <circle
                cx="10"
                cy="10"
                r="7.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeDasharray="24 40"
                strokeLinecap="round"
              />
            </motion.svg>
          ) : phase === 'check' ? (
            <motion.svg
              key="check"
              viewBox="0 0 20 20"
              className="w-4 h-4 text-emerald-400"
              initial={{ opacity: 0, scale: 0.65 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.65 }}
              transition={SPRING_TACTILE}
            >
              <motion.path
                d="M4.5 10.5 L8.3 14.3 L15.8 6.2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
              />
            </motion.svg>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0, scale: 0.75, filter: 'blur(3px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.75, filter: 'blur(3px)' }}
              transition={{ duration: 0.14 }}
              className="inline-flex items-center justify-center"
            >
              {icon}
            </motion.span>
          )}
        </AnimatePresence>
      </span>

      <MorphText textKey={phase === 'check' ? 'done' : 'idle'}>
        {phase === 'check' ? doneLabel : children}
      </MorphText>
    </motion.button>
  );
}
