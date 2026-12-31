export default function Driver() {
  return (
    <svg
      className="driver"
      aria-hidden="true"
      viewBox="0 0 340 188"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        opacity=".5"
        d="M23 171h294M54 170l-13-60q-2-20 17-18l16 13M79 36q101-27 167 3l47 89M236 169l12-27 55-5"
      />
      <path fill="#999" stroke="none" d="M69 169l-7-60q7-18 27-16l30 8 33 68" />
      <path
        fill="#eee"
        stroke="#eee"
        d="M87 169l-9-49q-4-24 20-32l10-9 20 6-4 12 14 12 20 29 44-16 5 10-54 23-25-22 11 36z"
      />
      <g className="head">
        <path
          fill="#eee"
          stroke="#eee"
          d="M102 84Q80 62 99 47q21-13 34 6l2 8 7 10-6 2-2 11-12 3-4 10-20-9z"
        />
        <path stroke="#121212" d="M125 63h3" />
        <path strokeDasharray="5 4" strokeWidth="1.4" d="M81 34h75v63H81z" />
      </g>
      <path strokeWidth="6" d="M193 109l24 39m-12-19 26 10" />
      <path d="M244 126V95h26v31zm-9 1h44" />
      <circle cx="257" cy="110" r="6" />
      <path
        className="sensor"
        strokeDasharray="4 5"
        strokeWidth="1"
        d="M242 98L156 36M242 121l-86-24"
      />
      <g className="alert">
        <path d="M280 97q16 10 0 20m9-27q26 17 0 34m9-41q35 24 0 48" />
      </g>
    </svg>
  );
}
