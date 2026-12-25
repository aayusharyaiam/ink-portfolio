/** The pen, in a 44 x 300 box. The nib tip is at (22, 300), matching PEN in lib/ink/engine.ts. */
export function FountainPen() {
  return (
    <svg viewBox="0 0 44 300">
    <defs>
      <linearGradient id="lac" x1="0" x2="1"><stop offset="0" stopColor="#060a20"/><stop offset=".13" stopColor="#16205a"/><stop offset=".27" stopColor="#5a6bc0"/><stop offset=".33" stopColor="#c3ccf5"/><stop offset=".39" stopColor="#33408f"/><stop offset=".62" stopColor="#121a4a"/><stop offset=".88" stopColor="#080c28"/><stop offset="1" stopColor="#232d68"/></linearGradient>
      <linearGradient id="gold" x1="0" x2="1"><stop offset="0" stopColor="#7a5516"/><stop offset=".2" stopColor="#d9ab4a"/><stop offset=".34" stopColor="#fff3c4"/><stop offset=".5" stopColor="#d6a441"/><stop offset=".8" stopColor="#8d6219"/><stop offset="1" stopColor="#c99a40"/></linearGradient>
      <linearGradient id="steel" x1="0" x2="1"><stop offset="0" stopColor="#787f88"/><stop offset=".22" stopColor="#e3e7ea"/><stop offset=".4" stopColor="#fff"/><stop offset=".52" stopColor="#c3c9cf"/><stop offset=".78" stopColor="#8b929b"/><stop offset="1" stopColor="#565d67"/></linearGradient>
      <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity=".5"/><stop offset=".08" stopColor="#000" stopOpacity="0"/><stop offset=".9" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".4"/></linearGradient>
    </defs>
    <path d="M15 230H29L27 262Q24 280 22 288Q20 280 17 262Z" fill="#14151c"/>
    <path d="M12.500 229H31.500C32.500 238 34.500 246 33.500 253C31.500 268 24.500 285 22.500 299.300Q22 300.300 21.500 299.300C19.500 285 12.500 268 10.500 253C9.500 246 11.500 238 12.500 229Z" fill="url(#steel)" stroke="#4e5560" strokeWidth=".5"/>
    <path d="M15.500 234C15 244 14.500 250 16 257C17.500 265 20 273 21 279M28.500 234C29 244 29.500 250 28 257C26.500 265 24 273 23 279" fill="none" stroke="#6d747e" strokeWidth=".55" opacity=".8"/>
    <path d="M22 256V299" stroke="#22262e" strokeWidth=".8"/><circle cx="22" cy="254" r="2.300" fill="#191c24"/><path d="M20.200 255.700A2.500 2.500 0 0 0 24 255.500" stroke="#fff" strokeWidth=".6" fill="none"/>
    <path d="M8.500 181H35.500C34.500 198 32.500 210 32.800 226H11.200C11.500 210 9.500 198 8.500 181Z" fill="url(#lac)"/>
    <rect x="10.700" y="225" width="22.600" height="5" rx="1.600" fill="url(#gold)"/>
    <path d="M9 9Q10 1 22 1T35 9C38 40 40 80 40 110 40 140 38.500 160 37 175H7C5.500 160 4 140 4 110 4 80 6 40 9 9Z" fill="url(#lac)"/>
    <path d="M9 9Q10 1 22 1T35 9C38 40 40 80 40 110 40 140 38.500 160 37 175H7C5.500 160 4 140 4 110 4 80 6 40 9 9Z" fill="url(#shade)"/>
    <path d="M8.900 10Q10 1 22 1T35.100 10Q22 14 8.900 10Z" fill="url(#gold)"/>
    <rect x="6.300" y="173" width="31.400" height="8.500" rx="2" fill="url(#gold)"/><path d="M6.500 176H37.500M6.500 178.600H37.500" stroke="#6b4a12" strokeWidth=".6" opacity=".7"/>
    <path d="M26 17Q31 14 32.500 18L33.600 84Q30.500 88 27.400 84Z" transform="translate(1.500 2)" fill="#02041a" opacity=".45"/>
    <path d="M25.500 16Q30 12.500 32 17L33.200 82Q30.500 86 27.800 82Z" fill="url(#gold)" stroke="#6b4a12" strokeWidth=".4"/><circle cx="30.500" cy="84" r="4" fill="url(#gold)" stroke="#6b4a12" strokeWidth=".4"/><circle cx="29.300" cy="82.700" r="1.100" fill="#fffbe6"/>
  </svg>
  );
}
