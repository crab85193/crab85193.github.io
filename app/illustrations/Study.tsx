import { pixels } from "./Pixels";

// One tall scene. Narrow screens frame the horizon rather than scaling the
// entire room down to the width of a phone.
export default function Study() {
  return (
    <div className="study" aria-hidden="true">
      <svg
        viewBox="0 0 120 480"
        preserveAspectRatio="xMidYMid slice"
        shapeRendering="crispEdges"
        fill="#181818"
      >
        <defs>
          <pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse">
            <path fill="white" d="M0 0h1v1H0zM2 2h1v1H2z" />
          </pattern>
          <pattern
            id="sea"
            width="31"
            height="11"
            patternUnits="userSpaceOnUse"
          >
            <path fill="#eee" d="M0 1h7v1H0zM12 6h11v1H12zM25 3h3v1H25z" />
          </pattern>
          <path
            id="cloud"
            d="M0 17h6v-3h6V9h4V6h6V2h4V0h10v3h4v5h3v4h8v2h4v2h9v2H0z"
          />
          <path
            id="bird"
            d="M0 0h4v2h3v2h2V2h3V0h4v1h-3v2h-2v2H9v2H7V5H5V3H3V1H0z"
          />
        </defs>
        <rect width="120" height="480" />
        {Array.from({ length: 84 }, (_, i) => (
          <rect
            key={i}
            x={(i * 47 + 9) % 120}
            y={(i * i * 37 + i * 17) % 163}
            width={i % 8 ? 1 : 2}
            height="1"
            fill="white"
          />
        ))}
        <path
          data-motion="starlight"
          fill="white"
          d="M29 53h2v4h4v2h-4v4h-2v-4h-4v-2h4zM81 96h1v3h3v1h-3v3h-1v-3h-3v-1h3zM20 114h3v-2h3v-2h3v-2h4v2h-3v2h-3v2h-3v2h-4z"
        />
        <path fill="url(#dots)" d="M0 104h120v77H0z" />
        <use href="#cloud" x="-17" y="138" fill="#777" />
        <use href="#cloud" x="75" y="114" fill="#aaa" />
        <path
          fill="#aaa"
          d="M0 171h24v-7h6v-6h5v-3h13v3h4v6h12v-5h8v-6h6v-7h18v6h6v5h18v126H0z"
        />
        <path fill="url(#dots)" d="M0 171h120v42H0z" />
        <circle cx="78" cy="224" r="21" fill="white" />
        <use href="#cloud" x="-9" y="193" fill="#eee" />
        <use href="#cloud" x="92" y="184" fill="#eee" />
        <g data-motion="gulls">
          <use href="#bird" x="45" y="190" />
          <use href="#bird" x="31" y="199" />
          <use href="#bird" x="63" y="184" />
        </g>
        <path
          fill="#666"
          d="M0 220h12v4h9v5h9v3h7v3h7v2h52v-4h8v-5h6v-4h10v22H0z"
        />
        <path fill="#444" d="M0 240h120v66H0z" />
        <path data-motion="waves" fill="url(#sea)" d="M-31 242h151v64H-31z" />
        <path
          fill="white"
          data-motion="reflection"
          d="M65 241h28v2H65zM70 245h18v2H70zM62 250h23v2H62zM74 255h18v2H74zM65 261h19v1H65zM72 265h9v2h-9z"
        />
        <g data-motion="dinghy">
          <path d="M35 259h26l-4 5H39zM48 233h2v27h-2z" />
          <path fill="white" d="M47 235v22H35zM52 241v15h8z" />
        </g>
        <path d="M0 273h120v4H0zM0 279h120v2H0zM3 277h3v27H3zM112 277h3v27h-3z" />
        <path fill="#ddd" d="M0 295h120v89H0z" />
        <path d="M0 297h120v5H0zM0 304h120v1H0zM9 286l-4-11 9 6-2-16 6 10 6-14-1 17 10-8-8 16zM8 284h20l-3 13H11z" />
        <path fill="#aaa" d="M0 307h120v56H0z" />
        <path fill="url(#dots)" d="M0 307h120v56H0z" />
        <g transform="translate(4 307) scale(1.12)">
          <path d="M17 6H74V8H77V54H74V56H17V54H14V8H17Z" />
          <path fill="white" d="M17 9H74V53H17Z" />
          <path d="M21 13H70V46H21ZM23 49H26V51H23ZM57 49H68V51H57ZM39 56H52V59H64V61H27V59H39ZM16 62H73V64H75V68H14V64H16Z" />
          <path fill="white" d="M18 64H71V65H18ZM33 66H56V67H33Z" />
          <g fill="white" transform="translate(28 19) scale(2)">
            <g data-motion="screen-crab">{pixels.crab.props.children}</g>
          </g>
          <path
            fillRule="evenodd"
            d="M80 52H95V55H99V64H95V66H93V68H82V66H80ZM95 57V62H97V57Z"
          />
          <path
            data-motion="steam"
            d="M83 48V43H86V39H84V35H86V38H88V44H85V48ZM90 46V41H92V37H94V42H92V46Z"
          />
        </g>
        <path fill="white" d="M0 386h120v2H0zM11 397h98v42H11z" />
        <path d="M14 400h92v36H14z" />
        {[17, 28, 36, 48, 54].map((x, i) => (
          <path
            key={x}
            fill="#eee"
            d={`M${x} 434v-${23 + i * 2}h${i % 2 ? 5 : 7}v${23 + i * 2}z`}
          />
        ))}
        <path fill="#aaa" d="M69 408h33v24H69z" />
        <path d="M76 415h19v3H76zM79 426h13v3H79zM16 418h46v2H16z" />
        <path fill="url(#dots)" d="M0 450h120v30H0z" />
      </svg>
    </div>
  );
}
