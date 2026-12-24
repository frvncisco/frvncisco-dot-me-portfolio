import type { ComponentProps } from "react";

// The hero's rings as one flat shape with real holes, so it takes any color on any ground. Always
// decorative: name the link around it.
export function Logo(props: ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      width={28}
      height={28}
      fill="currentColor"
      {...props}
    >
      <path
        transform="rotate(32 14 14)"
        fillRule="evenodd"
        d="M1.4 14a12.6 9.4 0 1 0 25.2 0a12.6 9.4 0 1 0 -25.2 0zM8 14.4a7.6 5.4 0 1 0 15.2 0a7.6 5.4 0 1 0 -15.2 0zM13.4 14.8a3.6 2.5 0 1 0 7.2 0a3.6 2.5 0 1 0 -7.2 0z"
      />
    </svg>
  );
}
