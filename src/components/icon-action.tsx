interface IconActionProps {
  label: string;
  onClick: () => void;
}

// Only these two props reach the page; anything else a caller passes is dropped.
export function IconAction({ label, onClick }: IconActionProps) {
  return (
    <button className="icon-action" aria-label={label} onClick={onClick}>
      <svg viewBox="0 0 16 16" width="16" height="16">
        <path d="M8 3l5 6H3z" />
      </svg>
    </button>
  );
}
