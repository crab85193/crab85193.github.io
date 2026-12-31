// The drawings use a 40 x 32 integer grid, with a common two-pixel outline.
const drawings = {
  certificate: (
    <>
      <path fillRule="evenodd" d="M2 2H38V26H2ZM5 5V23H35V5Z" />
      <path d="M9 9H31V11H9ZM9 14H21V16H9ZM9 18H18V20H9ZM25 16H31V18H33V24H31V32L28 29L25 32V24H23V18H25Z" />
      <path fill="white" d="M26 19H30V23H26Z" />
    </>
  ),
  network: (
    <>
      <path d="M13 1H27V11H21V15H34V21H39V31H25V21H31V18H9V21H15V31H1V21H6V15H19V11H13Z" />
      <path fill="white" d="M16 4H24V8H16ZM4 24H12V28H4ZM28 24H36V28H28Z" />
    </>
  ),
  shield: (
    <>
      <path d="M20 0L35 5V17H33V21H30V24H27V27L20 32L13 27V24H10V21H7V17H5V5Z" />
      <path
        fill="white"
        d="M14 13H16V9H18V7H22V9H24V13H26V22H14ZM18 13H22V10H18ZM19 16V19H21V16Z"
        fillRule="evenodd"
      />
    </>
  ),
  car: (
    <>
      <path d="M9 4H31L35 13H39V17H37V30H30V26H10V30H3V17H1V13H5Z" />
      <path
        fill="white"
        d="M11 7H29L32 14H8ZM6 18H12V22H6ZM28 18H34V22H28ZM15 21H25V23H15Z"
      />
    </>
  ),
  briefcase: (
    <>
      <path
        d="M12 7V2H28V7H37V9H39V28H37V30H3V28H1V9H3V7ZM15 7H25V5H15Z"
        fillRule="evenodd"
      />
      <path
        fill="white"
        d="M4 10H36V16H24V14H16V16H4ZM4 19H16V22H24V19H36V27H4ZM19 17H21V19H19Z"
      />
    </>
  ),
  computer: (
    <>
      <path d="M5 1H33V3H35V24H5ZM3 26H37V28H39V31H1V28H3Z" />
      <path fill="white" d="M7 3H33V22H7ZM4 28H36V29H4Z" />
      <path d="M9 5H31V18H9ZM24 20H31V21H24ZM9 20H11V21H9Z" />
      <g className="display">
        <path
          fill="white"
          d="M12 8H14V9H16V10H18V12H16V13H14V14H12V12H14V10H12ZM20 13H26V15H20Z"
        />
      </g>
    </>
  ),
  scope: (
    <>
      <path d="M1 5H39V28H36V30H30V28H10V30H4V28H1ZM10 5V1H30V5H28V3H12V5Z" />
      <path fill="white" d="M3 7H37V26H3Z" />
      <path d="M5 9H26V24H5ZM29 9H35V14H29ZM29 16H31V18H29ZM33 16H35V18H33ZM30 20H34V24H30Z" />
      <path
        className="display"
        stroke="white"
        fill="none"
        d="M6 17H10V13H12V10H14V15H16V20H18V22H20V17H25"
      />
    </>
  ),
  robot: (
    <>
      <path d="M18 0H22V4H21V7H32V10H35V21H32V23H8V21H5V10H8V7H19V4H18ZM5 24H35V26H37V30H35V32H5V30H3V26H5Z" />
      <path fill="white" d="M9 9H31V21H9ZM6 26H34V30H6Z" />
      <path className="display" d="M13 12H17V17H13ZM23 12H27V17H23Z" />
      <path d="M8 27H12V29H8ZM28 27H32V29H28ZM15 27H25V29H15Z" />
    </>
  ),
  horn: (
    <>
      <path d="M3 11H15V9H19V7H23V5H26V3H29V26H26V24H23V22H19V20H13V23H15V30H8V27H7V20H3V18H1V13H3Z" />
      <path
        fill="white"
        d="M5 13H12V18H5ZM15 12H19V10H23V8H26V21H23V19H19V17H15Z"
      />
      <path
        className="display"
        d="M32 13H40V15H32ZM32 7H35V5H38V7H35V9H32ZM32 19H35V21H38V23H35V21H32Z"
      />
    </>
  ),
  book: (
    <path
      fillRule="evenodd"
      d="M1 5H14V7H18V9H22V7H26V5H39V28H25V30H15V28H1ZM4 8V25H14V26H19V12H16V10H13V8ZM36 8H27V10H24V12H21V26H26V25H36Z"
    />
  ),
  trophy: (
    <path
      fillRule="evenodd"
      d="M9 1H31V4H38V12H36V15H32V17H28V19H25V21H22V26H29V31H11V26H18V21H15V19H12V17H8V15H4V12H2V4H9ZM5 7V11H7V13H10V7ZM30 7V13H33V11H35V7ZM13 4H16V13H13Z"
    />
  ),
};
export function Sprite({ name }: { name: string }) {
  if (!Object.hasOwn(drawings, name))
    throw new Error("Unknown sprite: " + name);
  return (
    <svg
      className="sprite"
      viewBox="0 0 40 32"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {drawings[name as keyof typeof drawings]}
    </svg>
  );
}
