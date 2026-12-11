import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4.5 11.5L11.5 4.5" />
      <path d="M5.5 4.5H11.5V10.5" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M3.5 8H12.5" />
      <path d="M8.5 4L12.5 8L8.5 12" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12.5 8H3.5" />
      <path d="M7.5 4L3.5 8L7.5 12" />
    </svg>
  );
}

export function ArrowUpIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M8 12.5V3.5" />
      <path d="M4 7.5L8 3.5L12 7.5" />
    </svg>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.5" />
      <path d="M10.5 5.5V4C10.5 3.17 9.83 2.5 9 2.5H4C3.17 2.5 2.5 3.17 2.5 4V9C2.5 9.83 3.17 10.5 4 10.5H5.5" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M3.5 8.5L6.5 11.5L12.5 4.5" />
    </svg>
  );
}

export function FileTextIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M9.5 2H4.5C3.95 2 3.5 2.45 3.5 3V13C3.5 13.55 3.95 14 4.5 14H11.5C12.05 14 12.5 13.55 12.5 13V5L9.5 2Z" />
      <path d="M9.5 2V5H12.5" />
      <path d="M5.75 8.25H10.25" />
      <path d="M5.75 10.75H8.75" />
    </svg>
  );
}

export function GitHubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8 1.33C4.31 1.33 1.33 4.31 1.33 8c0 2.95 1.91 5.45 4.56 6.33.33.06.45-.14.45-.32 0-.16-.01-.68-.01-1.24-1.85.4-2.24-.79-2.24-.79-.3-.77-.74-.97-.74-.97-.61-.41.05-.41.05-.41.67.05 1.02.69 1.02.69.6 1.02 1.56.73 1.94.56.06-.43.23-.73.42-.89-1.48-.17-3.03-.74-3.03-3.29 0-.73.26-1.32.69-1.79-.07-.17-.3-.85.07-1.76 0 0 .56-.18 1.83.68a6.38 6.38 0 0 1 3.34 0c1.27-.86 1.83-.68 1.83-.68.37.91.14 1.59.07 1.76.43.47.69 1.06.69 1.79 0 2.56-1.56 3.12-3.04 3.29.24.21.45.61.45 1.24 0 .89-.01 1.61-.01 1.83 0 .18.12.39.46.32A6.67 6.67 0 0 0 14.67 8c0-3.69-2.98-6.67-6.67-6.67Z"
      />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M3.42 2.25a1.18 1.18 0 1 0 0 2.36 1.18 1.18 0 0 0 0-2.36ZM2.4 5.64h2.04V13.5H2.4V5.64Zm3.34 0h1.95v1.08h.03c.27-.52.94-1.26 2.26-1.26 2.13 0 2.62 1.37 2.62 3.19V13.5h-2.04V9.02c0-.88-.02-2.01-1.23-2.01-1.23 0-1.42.96-1.42 1.95V13.5H5.74V5.64Z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2" y="3.25" width="12" height="9.5" rx="1.5" />
      <path d="M2.5 4.25L8 8.25L13.5 4.25" />
    </svg>
  );
}
