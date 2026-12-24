const PATHS = {
  resume: <path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7" />,
  shirt: <path d="M8 4L3 7l2 5 3-1v9h8v-9l3 1 2-5-5-3a4 4 0 01-8 0z" />,
  wheel: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="2" /><path d="M3.5 10.5h6M14.5 10.5h6M12 14v7" /></>,
  horn: <path d="M4 10v4h4l8 5V5l-8 5zM19 9a5 5 0 010 6" />,
  sound: <><path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></>,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  left: <path d="M15 5l-7 7 7 7" />,
  right: <path d="M9 5l7 7-7 7" />,
};

export default function Icon({ name }: { name: keyof typeof PATHS }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true">{PATHS[name]}</svg>;
}
