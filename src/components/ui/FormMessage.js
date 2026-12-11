/** Status line under forms. message: { text, type: "ok" | "bad" } */
export default function FormMessage({ message }) {
  if (!message?.text) return <p className="sr-only" role="status" />;
  return (
    <p role="status" className={`text-body-sm rounded px-3 py-2 ${message.type === "ok" ? "bg-lime-light text-ink" : "bg-[#FDECEC] text-error"}`}>
      {message.text}
    </p>
  );
}
