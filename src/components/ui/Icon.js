/** Material Symbols icon. <Icon name="search" /> */
export default function Icon({ name, fill = false, className = "", label }) {
  return (
    <span className={`icon ${fill ? "icon-fill" : ""} ${className}`} aria-hidden={label ? undefined : true} aria-label={label} role={label ? "img" : undefined}>
      {name}
    </span>
  );
}
