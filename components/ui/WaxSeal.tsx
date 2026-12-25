/** The blank wax seal pressed beside the heart. */
export function WaxSeal() {
  return (
    <svg className="seal" viewBox="0 0 100 100">
        <defs>
          <radialGradient id="wx" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#d8433a"/><stop offset=".45" stopColor="#a81f1f"/><stop offset="1" stopColor="#660d12"/></radialGradient>
          <radialGradient id="wf" cx=".62" cy=".7" r=".85"><stop offset="0" stopColor="#bd2b28"/><stop offset=".6" stopColor="#9b1a1c"/><stop offset="1" stopColor="#74100f"/></radialGradient>
          <filter id="wb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6"/></filter>
        </defs>
        <path transform="translate(3 5)" d="M50 4C63 2 70 9 80 14S96 30 95 44 99 66 90 77 71 93 58 95 33 98 21 88 5 70 5 55 3 33 13 21 36 6 50 4Z" fill="#3c2010" opacity=".4" filter="url(#wb)"/>
        <path d="M50 4C63 2 70 9 80 14S96 30 95 44 99 66 90 77 71 93 58 95 33 98 21 88 5 70 5 55 3 33 13 21 36 6 50 4Z" fill="url(#wx)"/>
        <path d="M14 33C20 18 34 10 50 9" fill="none" stroke="#ffb3a4" strokeWidth="3" strokeLinecap="round" opacity=".6" filter="url(#wb)"/>
        <circle cx="50" cy="50" r="33" fill="url(#wf)" stroke="#5c0b0e" strokeWidth="2"/>
        <path d="M27 74A33 33 0 0 0 82 58" fill="none" stroke="#f0776a" strokeWidth="1.8" strokeLinecap="round" opacity=".7"/>
        <circle cx="50" cy="50" r="27" fill="none" stroke="#6d0f11" strokeWidth="1.2" opacity=".7"/><circle cx="50.500" cy="50.800" r="27" fill="none" stroke="#e0584d" strokeWidth=".7" opacity=".6"/>
      </svg>
  );
}
