import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <path d="M12 3v1" />
            <path d="M12 20v1" />
            <path d="M3 12H2" />
            <path d="M22 12h-1" />
            <path d="M5.64 5.64l.71-.71" />
            <path d="M18.36 18.36l-.71.71" />
            <path d="M5.64 18.36l.71.71" />
            <path d="M18.36 5.64l-.71-.71" />
            <path d="M16 17.01V12a4 4 0 1 0-8 0v5.01" />
            <path d="M12 12a4 4 0 0 0 4 4h.01" />
        </svg>
    );
}
