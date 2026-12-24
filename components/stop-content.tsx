import { useState } from "react";
import { EDUCATION, PROFILE, STOPS, type Block, type Stop } from "@/lib/content";

export function Numbers({ items }: { items: [string, string][] }) {
  return (
    <div className="nums">
      {items.map(([value, label]) => (
        <div key={label}><b>{value}</b>{label}</div>
      ))}
    </div>
  );
}

function CopyEmail() {
  const [label, setLabel] = useState("Copy email");
  const copy = () => navigator.clipboard.writeText(PROFILE.email).then(() => setLabel("Copied"), () => setLabel("Select the email above"));
  return <button type="button" className="go" onClick={copy}>{label}</button>;
}

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "text":
      return <p>{block.text}</p>;
    case "nums":
      return <Numbers items={block.items} />;
    case "list":
      return (
        <>
          <h3>{block.title}</h3>
          <ul>
            {block.items.map((item) =>
              typeof item === "string" ? <li key={item}>{item}</li> : <li key={item[0]}><b>{item[0]}</b> {item[1]}</li>,
            )}
          </ul>
        </>
      );
    case "tags":
      return (
        <>
          {block.title && <h3>{block.title}</h3>}
          {block.text && <p>{block.text}</p>}
          <div className="tags">{block.items.map((t) => <span key={t}>{t}</span>)}</div>
        </>
      );
    case "links":
      return (
        <div className="actions">
          {block.copyEmail && <CopyEmail />}
          {block.items.map(([label, href]) => (
            <a key={href} className="btn" href={href} target="_blank" rel="noopener">{label}</a>
          ))}
        </div>
      );
  }
}

export function StopContent({ stop }: { stop: Stop }) {
  return (
    <>
      <h2>{stop.title}</h2>
      {stop.meta && <p className="meta">{stop.meta}</p>}
      {stop.blocks.map((block, i) => <BlockView key={i} block={block} />)}
    </>
  );
}

/** Everything on one page, for people in a hurry. */
export function Resume() {
  return (
    <>
      <h2>{PROFILE.name}</h2>
      <p className="meta">{PROFILE.role}. {PROFILE.email}, {PROFILE.phone}</p>
      <div className="actions"><a className="btn" href={PROFILE.cv} download>Download PDF</a></div>
      {STOPS.filter((s) => s.id !== "about").map((s) => (
        <section key={s.id} className="chapter"><StopContent stop={s} /></section>
      ))}
      <h3>Education</h3>
      <p>{EDUCATION}</p>
    </>
  );
}
