import Button from "./Button";
import Icon from "./Icon";

export default function EmptyState({ icon = "local_parking", title, text, href, linkLabel, action, className = "" }) {
  return (
    <div className={`card p-8 sm:p-10 text-center flex flex-col items-center gap-3 ${className}`}>
      <span className="w-12 h-12 rounded-md bg-lime-light grid place-items-center">
        <Icon name={icon} className="text-[24px]" />
      </span>
      <h3 className="font-display text-title-md">{title}</h3>
      {text ? <p className="text-body-md text-text-muted max-w-md">{text}</p> : null}
      {href ? <Button variant="dark" href={href} className="mt-2">{linkLabel}</Button> : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}
