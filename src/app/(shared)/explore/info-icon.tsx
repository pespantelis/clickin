const InfoIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="group size-5 fill-none stroke-current"
  >
    <path
      className="stroke-muted-foreground/40 group-active:fill-muted-foreground/40"
      d="M12 3c7.2 0 9 1.8 9 9s-1.8 9 -9 9s-9 -1.8 -9 -9s1.8 -9 9 -9z"
    />
    <g className="stroke-muted-foreground/60 stroke-[1.5] group-active:stroke-background group-active:stroke-2">
      <path d="M12 9h.01" />
      <path d="M11 12h1v4h1" />
    </g>
  </svg>
)

export { InfoIcon }
