export type Collaborator = { name: string; color: string };

/** A multiplayer-style arrow pointer; its tip sits at the element's top-left corner. */
export function Cursor({ name, color }: { name?: string; color: string }) {
  return (
    <span aria-hidden className="pointer-events-none relative block">
      <svg data-arrow viewBox="0 0 24 24" className="absolute -top-px -left-0.5 size-4.5 origin-top-left drop-shadow-[0_1px_2px_rgb(0_0_0/0.5)]">
        <path d="M4 2.6c0-.5.5-.8 1-.6l14.4 7.9c.5.3.4 1-.1 1.2l-6.3 1.6-3 5.9c-.2.5-1 .4-1.1-.1Z" fill={color} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      {name && (
        <span
          className="absolute top-4 left-3.5 rounded-full px-2 py-0.5 text-[11px] leading-4 font-medium whitespace-nowrap text-bg shadow-[0_4px_12px_rgb(0_0_0/0.35)]"
          style={{ background: color }}
        >
          {name}
        </span>
      )}
    </span>
  );
}

/** A slim text-insertion (I-beam) pointer. */
export function IBeam({ color }: { color: string }) {
  return (
    <svg aria-hidden viewBox="0 0 8 24" className="h-full w-auto drop-shadow-[0_1px_1.5px_rgb(0_0_0/0.6)]">
      <path d="M1.5 2h5M4 2v20M1.5 22h5" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.9" />
      <path d="M1.5 2h5M4 2v20M1.5 22h5" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** Four corner handles of a design-tool selection box. */
export function Handles({ color }: { color: string }) {
  return (
    <>
      {["-top-[3.5px] -left-[3.5px]", "-top-[3.5px] -right-[3.5px]", "-bottom-[3.5px] -left-[3.5px]", "-bottom-[3.5px] -right-[3.5px]"].map((pos) => (
        <span key={pos} className={`absolute ${pos} size-1.5 rounded-[1.5px] border bg-white`} style={{ borderColor: color }} />
      ))}
    </>
  );
}
