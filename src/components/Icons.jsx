const base = "h-5 w-5 accent-text";

export function StrengthIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={base}>
      <path d="M3 10v4" />
      <path d="M6 8v8" />
      <path d="M10 6v12" />
      <path d="M14 9.5h-4" />
      <path d="M14 14.5h-4" />
      <path d="M14 12h6" />
      <path d="M18 8v8" />
      <path d="M21 10v4" />
    </svg>
  );
}

export function PulseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={base}>
      <path d="M3 12h4l2.2-4.5L13 17l2.5-5H21" />
      <path d="M21 5v14" opacity="0.35" />
      <path d="M3 5v14" opacity="0.35" />
    </svg>
  );
}

export function MealIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={base}>
      <path d="M4 13c0 4 2.7 7 8 7s8-3 8-7H4Z" />
      <path d="M8 13c0-3.5 1.8-6 4-6s4 2.5 4 6" />
      <path d="M12 7V4" />
    </svg>
  );
}

export function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={base}>
      <path d="m12 3 1.8 4.6L18 9.4l-4.2 1.8L12 16l-1.8-4.8L6 9.4l4.2-1.8L12 3Z" />
      <path d="M19 16.5 20 19l2.5 1-2.5 1-1 2.5-1-2.5L15.5 20l2.5-1 1-2.5Z" />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2.5v2.2" />
      <path d="M12 19.3v2.2" />
      <path d="m4.9 4.9 1.6 1.6" />
      <path d="m17.5 17.5 1.6 1.6" />
      <path d="M2.5 12h2.2" />
      <path d="M19.3 12h2.2" />
      <path d="m4.9 19.1 1.6-1.6" />
      <path d="m17.5 6.5 1.6-1.6" />
    </svg>
  );
}

export function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <path d="M20 15.2A7.8 7.8 0 1 1 8.8 4a6.6 6.6 0 1 0 11.2 11.2Z" />
    </svg>
  );
}

export const iconMap = {
  strength: StrengthIcon,
  pulse: PulseIcon,
  meal: MealIcon,
  spark: SparkIcon,
};
