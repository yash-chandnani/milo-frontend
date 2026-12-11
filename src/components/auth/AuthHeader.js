export default function AuthHeader({ kicker = "Ahmedabad driver & host account", title, subtitle }) {
  return (
    <div className="flex flex-col gap-1.5 animate-panel-enter">
      <span className="label-mono text-text-muted">{kicker}</span>
      <h1 className="font-display text-headline-sm md:text-[32px] md:leading-[38px] font-bold">{title}</h1>
      {subtitle ? <p className="text-body-sm text-text-muted">{subtitle}</p> : null}
    </div>
  );
}
