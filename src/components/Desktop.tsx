import type { ReactNode } from 'react';

// Draw on a fixed pixel grid so desktop shortcuts stay sharp at each size.
const glyphs = {
  folder: <><path fill="#303435" d="M2 5h8l2 2h9v3h2v10H1V5z"/><path fill="#e89831" d="M3 7h6l2 2h8v2H3z"/><path fill="#ffe291" d="M4 10h17v3H3v-2h1z"/><path fill="#f7bc47" d="M3 13h18v5H3z"/><path fill="#fff0ad" d="M3 12h16v1H3z"/></>,
  profile: <><path fill="#293539" d="M7 2h10v2h2v9h-3v2h3v2h3v5H2v-5h3v-2h3v-2H5V4h2z"/><path fill="#ccd5fd" d="M7 5h10v5h-2v3H9v-3H7z"/><path fill="#7e9bea" d="M5 18h4v-3h6v2h4v3H5z"/><path fill="#fff8df" d="M8 5h7v2H8z"/></>,
  mail: <><path fill="#283336" d="M1 5h22v15H1z"/><path fill="#f5ebc8" d="M3 7h18v11H3z"/><path fill="#b9ae89" d="M3 15h3v-2h3v-2h6v2h3v2h3v2h-4v-2h-3v-2h-4v2H7v2H3z"/><path fill="#536574" d="M3 7h3v2h3v2h6V9h3V7h3v2h-2v2h-3v2H8v-2H5V9H3z"/></>,
  document: <><path fill="#253135" d="M4 1h11v2h3v3h3v17H4z"/><path fill="#f6f1db" d="M6 3h7v5h6v13H6z"/><path fill="#98a9be" d="M15 4h2v2h-2zM8 10h9v2H8zm0 4h9v1H8zm0 3h6v1H8z"/></>,
  papers: <><path fill="#283436" d="M7 1h13v16h-2v3h-3v3H2V7h2V4h3z"/><path fill="#93a9d8" d="M4 9h9v12H4z"/><path fill="#bfd2de" d="M6 6h10v12H6z"/><path fill="#fff3d4" d="M9 3h9v12H9z"/><path fill="#597092" d="M10 6h6v2h-6zm0 4h5v1h-5z"/></>,
  window: <><path fill="#263334" d="M1 3h22v18H1z"/><path fill="#eee9d9" d="M3 5h18v14H3z"/><path fill="#7492d3" d="M4 6h16v3H4z"/><path fill="#454f60" d="M6 11h4v5H6zm6 0h6v2h-6zm0 4h5v1h-5z"/></>,
};

export type IconName = keyof typeof glyphs;

export function PixelIcon({ name }: { name: IconName }) {
  return <svg className="pixel-icon" viewBox="0 0 24 24" width="24" height="24" shapeRendering="crispEdges" aria-hidden="true">{glyphs[name]}</svg>;
}

export function WindowTitle({ icon, as: Tag = 'h1', children }: { icon: IconName; as?: 'h1' | 'h2' | 'h3'; children: ReactNode }) {
  return <Tag className="titlebar"><PixelIcon name={icon} /><span>{children}</span><i className="bar-grip" aria-hidden="true" /></Tag>;
}
