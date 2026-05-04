type LogoProps = {
  onClick?: () => void;
};

export function Logo({ onClick }: LogoProps) {
  return (
    <button className="logo" onClick={onClick} type="button">
      <span className="logo-icon" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a8f5a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1.42 9a16 16 0 0121.16 0M5 12.55a11 11 0 0114.08 0M8.53 16.11a6 6 0 016.95 0M12 20h.01" />
        </svg>
      </span>
      Net<span>Velocity</span>
    </button>
  );
}
