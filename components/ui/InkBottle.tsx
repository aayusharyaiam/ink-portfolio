/** The ink bottle. Elements with class "b" take the current ink; #mouth is where the pen dips. */
export function InkBottle() {
  return (
    <svg viewBox="0 0 120 132" aria-hidden="true">
      <defs>
        <linearGradient id="gl" x1="0" x2="1"><stop offset="0" stopColor="#a9bcc6" stopOpacity=".75"/><stop offset=".14" stopColor="#fff" stopOpacity=".85"/><stop offset=".3" stopColor="#cfdce2" stopOpacity=".35"/><stop offset=".8" stopColor="#b9cad3" stopOpacity=".4"/><stop offset="1" stopColor="#8299a5" stopOpacity=".8"/></linearGradient>
        <linearGradient id="gs" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity=".38"/><stop offset=".2" stopColor="#fff" stopOpacity=".2"/><stop offset=".42" stopColor="#fff" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".4"/></linearGradient>
        <radialGradient id="gm" cx=".4" cy=".3"><stop offset="0" stopColor="#fff" stopOpacity=".45"/><stop offset=".5" stopColor="#fff" stopOpacity=".06"/><stop offset="1" stopColor="#000" stopOpacity=".25"/></radialGradient>
        <filter id="bs" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5"/></filter>
      </defs>
      <ellipse cx="70" cy="122" rx="54" ry="8" fill="#3c3420" opacity=".32" filter="url(#bs)"/>
      <path d="M22 44H98Q111 45 111 58V112Q110 126 96 126H24Q10 126 9 112V58Q9 45 22 44Z" fill="url(#gl)" stroke="#7d929d" strokeOpacity=".6"/>
      <g><path className="b" d="M25 58Q60 66 95 58Q101 58 101 65V108Q100 117 91 117H29Q20 117 19 108V65Q19 58 25 58Z"/><path d="M25 58Q60 66 95 58Q101 58 101 65V108Q100 117 91 117H29Q20 117 19 108V65Q19 58 25 58Z" fill="url(#gs)"/></g>
      <path d="M15 58V108" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".85"/><path d="M29 68V92" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".28"/>
      <path d="M32 27V42Q34 51 60 52Q86 51 88 42V27Z" fill="url(#gl)" stroke="#7d929d" strokeOpacity=".55"/>
      <path d="M32 35Q60 47 88 35" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="1.6"/>
      <ellipse cx="60" cy="26" rx="31" ry="12.5" fill="#e6eef1" stroke="#7d929d" strokeOpacity=".8"/>
      <ellipse cx="60" cy="26" rx="25" ry="9.4" fill="#46525c"/>
      <ellipse id="mouth" className="b" cx="60" cy="27.6" rx="23.4" ry="7.6"/><ellipse cx="60" cy="27.6" rx="23.4" ry="7.6" fill="url(#gm)"/>
      <ellipse id="ripple" cx="60" cy="27.6" rx="4" ry="1.4" fill="none" stroke="#fff" strokeWidth="1.1" opacity="0"/>
      <path d="M33 21Q42 14.500 58 14" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}
