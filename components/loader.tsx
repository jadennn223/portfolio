import { PROFILE } from "@/lib/content";
import { Resume } from "./stop-content";

export type Progress = { percent: number; label: string };

export default function Loader({ percent, label, done }: Progress & { done: boolean }) {
  return (
    <div id="load" className={done ? "gone" : undefined} style={{ "--p": `${percent}%` } as React.CSSProperties}>
      <div>
        <h2>{PROFILE.name}</h2>
        <p>{PROFILE.role}. Seven deliveries across Saigon tell the story.</p>
      </div>
      <div id="road" aria-hidden="true">
        <svg viewBox="0 0 62 46">
          <circle cx="13" cy="36" r="8" /><circle cx="50" cy="36" r="8" />
          <path d="M13 36h12l6-10h12l7 10M43 26l-4-14h-6M22 30l3-12h9l4 12" />
          <circle cx="29" cy="9" r="5" /><rect className="box" x="3" y="14" width="15" height="14" rx="2" />
        </svg>
      </div>
      <div id="progress" role="status"><span>{label}</span><b>{percent}%</b></div>
      <noscript><style>{"#road,#progress{display:none}#load{justify-content:flex-start}"}</style><Resume /></noscript>
    </div>
  );
}
