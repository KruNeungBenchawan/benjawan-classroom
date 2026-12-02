// Cartoon SVG artwork for ห้องเกมภาษาไทย ป.1–ม.3 (ห้องเรียนครูเบ็ญจวรรณ)
window.GAME_SVG_ART = {
  // === 6 Home Card Cover SVGs ===
  cover_balloons: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="บอลลูนสระลอยฟ้า">
      <defs>
        <radialGradient id="bPink" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#ffb3cb"/>
          <stop offset="55%" stop-color="#ff5d8f"/>
          <stop offset="100%" stop-color="#d62865"/>
        </radialGradient>
        <radialGradient id="bYellow" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#fff4ad"/>
          <stop offset="55%" stop-color="#ffd23f"/>
          <stop offset="100%" stop-color="#e59a00"/>
        </radialGradient>
        <radialGradient id="bMint" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#b4ffe4"/>
          <stop offset="55%" stop-color="#1fcf96"/>
          <stop offset="100%" stop-color="#0d9669"/>
        </radialGradient>
      </defs>
      <!-- Clouds -->
      <path d="M22 148c-8 0-14-6-14-14 0-7 5-13 12-14 3-10 12-17 23-17 12 0 22 9 24 20 7 1 13 7 13 15 0 6-5 10-12 10H22z" fill="#ffffff" opacity="0.88"/>
      <path d="M148 156c-6 0-11-5-11-11 0-6 4-10 10-11 2-8 9-13 18-13 9 0 17 7 19 15 5 1 10 6 10 12 0 5-4 8-10 8h-36z" fill="#ffffff" opacity="0.82"/>
      <!-- Strings -->
      <path d="M68 106 Q58 135 72 162" fill="none" stroke="#0d2f91" stroke-width="3" stroke-linecap="round"/>
      <path d="M150 104 Q162 134 146 164" fill="none" stroke="#0d2f91" stroke-width="3" stroke-linecap="round"/>
      <path d="M110 92 Q104 128 112 168" fill="none" stroke="#0d2f91" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Left Pink Balloon -->
      <ellipse cx="68" cy="68" rx="28" ry="34" fill="url(#bPink)" stroke="#1d1d35" stroke-width="3.5"/>
      <polygon points="68,101 62,109 74,109" fill="#ff5d8f" stroke="#1d1d35" stroke-width="2.5" stroke-linejoin="round"/>
      <ellipse cx="57" cy="54" rx="7" ry="12" transform="rotate(-22 57 54)" fill="#ffffff" opacity="0.5"/>
      <!-- Right Mint Balloon -->
      <ellipse cx="150" cy="66" rx="28" ry="34" fill="url(#bMint)" stroke="#1d1d35" stroke-width="3.5"/>
      <polygon points="150,99 144,107 156,107" fill="#1fcf96" stroke="#1d1d35" stroke-width="2.5" stroke-linejoin="round"/>
      <ellipse cx="139" cy="52" rx="7" ry="12" transform="rotate(-22 139 52)" fill="#ffffff" opacity="0.5"/>
      <!-- Center Yellow Balloon -->
      <ellipse cx="110" cy="52" rx="32" ry="39" fill="url(#bYellow)" stroke="#1d1d35" stroke-width="3.5"/>
      <polygon points="110,90 103,99 117,99" fill="#ffd23f" stroke="#1d1d35" stroke-width="2.5" stroke-linejoin="round"/>
      <ellipse cx="97" cy="37" rx="8" ry="14" transform="rotate(-20 97 37)" fill="#ffffff" opacity="0.55"/>
      <text x="110" y="61" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="24" fill="#1d1d35">อา</text>
      <!-- Sparkles -->
      <path d="M26 36l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#ffd23f"/>
      <path d="M192 26l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffffff"/>
    </svg>
  `,

  cover_baskets: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ตะกร้ามาตราตัวสะกด">
      <!-- Floating Letter Tiles -->
      <g transform="rotate(-14 58 58)">
        <rect x="34" y="34" width="44" height="44" rx="11" fill="#ffd23f" stroke="#1d1d35" stroke-width="3.5"/>
        <text x="56" y="65" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="26" fill="#1d1d35">ก</text>
      </g>
      <g transform="rotate(10 110 42)">
        <rect x="88" y="18" width="44" height="44" rx="11" fill="#ff5d8f" stroke="#1d1d35" stroke-width="3.5"/>
        <text x="110" y="49" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="26" fill="#ffffff">ด</text>
      </g>
      <g transform="rotate(-6 158 56)">
        <rect x="136" y="34" width="44" height="44" rx="11" fill="#1fcf96" stroke="#1d1d35" stroke-width="3.5"/>
        <text x="158" y="65" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="26" fill="#ffffff">บ</text>
      </g>
      <g transform="rotate(14 86 72)">
        <rect x="68" y="54" width="40" height="40" rx="10" fill="#5ce1e6" stroke="#1d1d35" stroke-width="3.5"/>
        <text x="88" y="83" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="24" fill="#1d1d35">น</text>
      </g>
      <!-- Basket Body -->
      <path d="M40 88h140l-18 66c-2 8-9 13-17 13H75c-8 0-15-5-17-13L40 88z" fill="#ff9f43" stroke="#1d1d35" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Woven Stripes -->
      <path d="M48 112h124 M54 134h112 M78 88v79 M110 88v79 M142 88v79" stroke="#cc6b14" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Basket Rim -->
      <rect x="30" y="76" width="160" height="20" rx="10" fill="#ffd23f" stroke="#1d1d35" stroke-width="3.5"/>
      <!-- Sparkles -->
      <circle cx="24" cy="52" r="5" fill="#ffd23f"/>
      <circle cx="196" cy="48" r="4" fill="#ffffff"/>
    </svg>
  `,

  cover_memory: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="จับคู่คำราชาศัพท์">
      <!-- Back Card -->
      <g transform="rotate(-10 82 105)">
        <rect x="42" y="58" width="76" height="96" rx="14" fill="#ff8a3d" stroke="#1d1d35" stroke-width="3.5"/>
        <rect x="52" y="68" width="56" height="76" rx="9" fill="#ffb86c" stroke="#ffffff" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="80" y="114" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="24" fill="#ffffff">?</text>
      </g>
      <!-- Front Card -->
      <g transform="rotate(8 138 105)">
        <rect x="98" y="54" width="80" height="100" rx="14" fill="#ffffff" stroke="#1d1d35" stroke-width="3.5"/>
        <rect x="110" y="64" width="56" height="20" rx="10" fill="#ffd23f"/>
        <text x="138" y="78" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="600" font-size="11" fill="#1d1d35">ราชาศัพท์</text>
        <text x="138" y="116" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="20" fill="#1746c7">เสวย</text>
      </g>
      <!-- Golden Crown -->
      <g transform="translate(66, 12)">
        <path d="M12 42 L6 14 L28 28 L44 6 L60 28 L82 14 L76 42 Z" fill="#ffd23f" stroke="#1d1d35" stroke-width="3.5" stroke-linejoin="round"/>
        <rect x="10" y="40" width="68" height="12" rx="6" fill="#ff9f43" stroke="#1d1d35" stroke-width="3.5"/>
        <circle cx="44" cy="27" r="5" fill="#ff5d8f"/>
        <circle cx="23" cy="31" r="4" fill="#1fcf96"/>
        <circle cx="65" cy="31" r="4" fill="#1fcf96"/>
      </g>
    </svg>
  `,

  cover_escape: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="หนีออกจากห้องนิราศภูเขาทอง">
      <!-- Door Frame -->
      <path d="M56 164 V64 C56 30 164 30 164 64 V164 Z" fill="#5c3317" stroke="#1d1d35" stroke-width="4"/>
      <!-- Inner Wooden Door -->
      <path d="M68 164 V68 C68 42 152 42 152 68 V164 Z" fill="#a65c2e" stroke="#1d1d35" stroke-width="3"/>
      <!-- Wood Planks -->
      <line x1="96" y1="48" x2="96" y2="164" stroke="#7a3e19" stroke-width="2.5"/>
      <line x1="124" y1="48" x2="124" y2="164" stroke="#7a3e19" stroke-width="2.5"/>
      <!-- Glowing Window Arch -->
      <path d="M88 86 V70 C88 57 132 57 132 70 V86 Z" fill="#ffd23f" stroke="#1d1d35" stroke-width="3"/>
      <line x1="110" y1="59" x2="110" y2="86" stroke="#1d1d35" stroke-width="2.5"/>
      <!-- Padlock -->
      <path d="M98 118 V108 C98 98 122 98 122 108 V118" fill="none" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"/>
      <rect x="92" y="116" width="36" height="28" rx="7" fill="#ffd23f" stroke="#1d1d35" stroke-width="3.5"/>
      <circle cx="110" cy="128" r="4" fill="#1d1d35"/>
      <path d="M108 130h4l1.5 8h-7z" fill="#1d1d35"/>
      <!-- Golden Key -->
      <g transform="translate(152, 86) rotate(25)">
        <circle cx="14" cy="14" r="10" fill="none" stroke="#ffd23f" stroke-width="5"/>
        <line x1="24" y1="14" x2="48" y2="14" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/>
        <line x1="38" y1="14" x2="38" y2="23" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>
        <line x1="46" y1="14" x2="46" y2="21" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>
      </g>
    </svg>
  `,

  cover_quizshow: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="เกมโชว์ระดับของภาษา">
      <!-- Spotlight Beams -->
      <polygon points="28,12 95,160 65,160" fill="#ffd23f" opacity="0.28"/>
      <polygon points="192,12 155,160 125,160" fill="#5ce1e6" opacity="0.28"/>
      <!-- Stage Podium -->
      <path d="M58 142 h104 l10 26 H48 Z" fill="#2d1e6b" stroke="#1d1d35" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="78" y="128" width="64" height="14" rx="5" fill="#ff5d8f" stroke="#1d1d35" stroke-width="3"/>
      <!-- Microphone Stand -->
      <rect x="106" y="92" width="8" height="38" fill="#cbd5e1" stroke="#1d1d35" stroke-width="2.5"/>
      <!-- Retro Mic Head -->
      <rect x="90" y="34" width="40" height="58" rx="20" fill="#ffd23f" stroke="#1d1d35" stroke-width="3.5"/>
      <line x1="94" y1="52" x2="126" y2="52" stroke="#1d1d35" stroke-width="2.5"/>
      <line x1="92" y1="64" x2="128" y2="64" stroke="#1d1d35" stroke-width="2.5"/>
      <line x1="94" y1="76" x2="126" y2="76" stroke="#1d1d35" stroke-width="2.5"/>
      <!-- Sound Waves & Badges -->
      <path d="M68 48 Q58 63 68 78" fill="none" stroke="#ff5d8f" stroke-width="4" stroke-linecap="round"/>
      <path d="M152 48 Q162 63 152 78" fill="none" stroke="#1fcf96" stroke-width="4" stroke-linecap="round"/>
      <rect x="28" y="92" width="44" height="24" rx="12" fill="#1fcf96" stroke="#1d1d35" stroke-width="2.5"/>
      <text x="50" y="109" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="13" fill="#ffffff">50:50</text>
      <rect x="148" y="92" width="44" height="24" rx="12" fill="#ff8a3d" stroke="#1d1d35" stroke-width="2.5"/>
      <text x="170" y="109" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="13" fill="#ffffff">×2</text>
    </svg>
  `,

  cover_timeline: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ไทม์ไลน์วรรณคดีไทย">
      <!-- Timeline Track -->
      <rect x="22" y="128" width="176" height="12" rx="6" fill="#0d2f91"/>
      <circle cx="44" cy="134" r="10" fill="#ff5d8f" stroke="#ffffff" stroke-width="3"/>
      <circle cx="88" cy="134" r="10" fill="#ffd23f" stroke="#ffffff" stroke-width="3"/>
      <circle cx="132" cy="134" r="10" fill="#1fcf96" stroke="#ffffff" stroke-width="3"/>
      <circle cx="176" cy="134" r="10" fill="#5ce1e6" stroke="#ffffff" stroke-width="3"/>
      <!-- Manuscript Scroll -->
      <rect x="46" y="42" width="106" height="66" rx="10" fill="#fff6d6" stroke="#1d1d35" stroke-width="3.5"/>
      <rect x="36" y="34" width="16" height="82" rx="8" fill="#ffd23f" stroke="#1d1d35" stroke-width="3.5"/>
      <rect x="144" y="34" width="16" height="82" rx="8" fill="#ffd23f" stroke="#1d1d35" stroke-width="3.5"/>
      <line x1="66" y1="62" x2="128" y2="62" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
      <line x1="66" y1="78" x2="116" y2="78" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
      <line x1="66" y1="94" x2="100" y2="94" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
      <!-- Hourglass -->
      <g transform="translate(154, 24)">
        <rect x="4" y="4" width="38" height="7" rx="3.5" fill="#ff8a3d" stroke="#1d1d35" stroke-width="2.5"/>
        <rect x="4" y="65" width="38" height="7" rx="3.5" fill="#ff8a3d" stroke="#1d1d35" stroke-width="2.5"/>
        <path d="M9 11 H37 L25 37 L37 65 H9 L21 37 Z" fill="#e0f2fe" stroke="#1d1d35" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M15 58 H31 L23 44 Z" fill="#ffd23f"/>
        <path d="M16 17 H30 L23 30 Z" fill="#ffd23f"/>
      </g>
    </svg>
  `,

  // === 8 Game 1 Cartoon Picture SVGs ===
  word_chang: `
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ภาพการ์ตูนช้าง">
      <circle cx="110" cy="112" r="88" fill="#dbeafe"/>
      <!-- Ears -->
      <ellipse cx="54" cy="108" rx="34" ry="44" fill="#7da7d9" stroke="#1d1d35" stroke-width="4"/>
      <ellipse cx="56" cy="110" rx="20" ry="28" fill="#f9a8d4"/>
      <ellipse cx="166" cy="108" rx="34" ry="44" fill="#7da7d9" stroke="#1d1d35" stroke-width="4"/>
      <ellipse cx="164" cy="110" rx="20" ry="28" fill="#f9a8d4"/>
      <!-- Head & Body -->
      <ellipse cx="110" cy="148" rx="46" ry="38" fill="#93bbf0" stroke="#1d1d35" stroke-width="4"/>
      <circle cx="110" cy="104" r="46" fill="#93bbf0" stroke="#1d1d35" stroke-width="4"/>
      <!-- Tusks -->
      <path d="M84 128 Q74 148 92 146" fill="#fffbeb" stroke="#1d1d35" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M136 128 Q146 148 128 146" fill="#fffbeb" stroke="#1d1d35" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Trunk -->
      <path d="M100 112 Q100 162 126 158 Q140 156 138 144 Q136 136 126 140 Q118 143 118 112" fill="#93bbf0" stroke="#1d1d35" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Eyes & Cheeks -->
      <circle cx="92" cy="94" r="6.5" fill="#1d1d35"/>
      <circle cx="90" cy="92" r="2.2" fill="#ffffff"/>
      <circle cx="128" cy="94" r="6.5" fill="#1d1d35"/>
      <circle cx="126" cy="92" r="2.2" fill="#ffffff"/>
      <ellipse cx="80" cy="108" rx="8" ry="5" fill="#ff7aa8" opacity="0.65"/>
      <ellipse cx="140" cy="108" rx="8" ry="5" fill="#ff7aa8" opacity="0.65"/>
      <!-- Water splash -->
      <circle cx="152" cy="128" r="5" fill="#38bdf8"/>
      <circle cx="164" cy="118" r="4" fill="#38bdf8"/>
    </svg>
  `,

  word_pla: `
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ภาพการ์ตูนปลา">
      <circle cx="110" cy="110" r="88" fill="#cffafe"/>
      <!-- Tail -->
      <path d="M146 110 L188 76 Q178 110 188 144 Z" fill="#ff5d8f" stroke="#1d1d35" stroke-width="4" stroke-linejoin="round"/>
      <!-- Top & Bottom Fins -->
      <path d="M84 72 Q106 42 132 72 Z" fill="#ff5d8f" stroke="#1d1d35" stroke-width="4" stroke-linejoin="round"/>
      <path d="M96 146 Q112 172 130 144 Z" fill="#ff8a3d" stroke="#1d1d35" stroke-width="4" stroke-linejoin="round"/>
      <!-- Body -->
      <ellipse cx="104" cy="110" rx="54" ry="40" fill="#ffd23f" stroke="#1d1d35" stroke-width="4"/>
      <!-- Stripes -->
      <path d="M108 71 Q100 110 108 149" fill="none" stroke="#ff8a3d" stroke-width="10" stroke-linecap="round"/>
      <path d="M128 76 Q121 110 128 144" fill="none" stroke="#ff8a3d" stroke-width="8" stroke-linecap="round"/>
      <!-- Side Fin -->
      <path d="M92 114 Q112 110 108 130 Q92 132 92 114 Z" fill="#ff5d8f" stroke="#1d1d35" stroke-width="3.5"/>
      <!-- Eye & Smile -->
      <circle cx="72" cy="100" r="9" fill="#ffffff" stroke="#1d1d35" stroke-width="3"/>
      <circle cx="70" cy="100" r="4.5" fill="#1d1d35"/>
      <circle cx="69" cy="98" r="1.8" fill="#ffffff"/>
      <path d="M56 118 Q66 126 76 118" fill="none" stroke="#1d1d35" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Bubbles -->
      <circle cx="40" cy="82" r="7" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
      <circle cx="32" cy="60" r="5" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
      <circle cx="48" cy="46" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="2.5"/>
    </svg>
  `,

  word_ban: `
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ภาพการ์ตูนบ้าน">
      <circle cx="110" cy="110" r="88" fill="#dcfce7"/>
      <!-- Sun -->
      <circle cx="166" cy="54" r="16" fill="#ffd23f" stroke="#1d1d35" stroke-width="3"/>
      <!-- Chimney -->
      <rect x="136" y="48" width="18" height="32" rx="4" fill="#ff8a3d" stroke="#1d1d35" stroke-width="3.5"/>
      <!-- House Walls -->
      <rect x="58" y="100" width="104" height="72" rx="8" fill="#fff7ed" stroke="#1d1d35" stroke-width="4"/>
      <!-- Roof -->
      <path d="M40 106 L110 46 L180 106 Z" fill="#ff5d8f" stroke="#1d1d35" stroke-width="4" stroke-linejoin="round"/>
      <!-- Door -->
      <path d="M94 172 V132 C94 122 126 122 126 132 V172 Z" fill="#a65c2e" stroke="#1d1d35" stroke-width="3.5"/>
      <circle cx="118" cy="150" r="3" fill="#ffd23f"/>
      <!-- Windows -->
      <rect x="68" y="116" width="20" height="22" rx="4" fill="#7dd3fc" stroke="#1d1d35" stroke-width="3"/>
      <rect x="132" y="116" width="20" height="22" rx="4" fill="#7dd3fc" stroke="#1d1d35" stroke-width="3"/>
      <!-- Grass -->
      <path d="M36 174 H184" stroke="#1fcf96" stroke-width="8" stroke-linecap="round"/>
    </svg>
  `,

  word_tao: `
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ภาพการ์ตูนเต่า">
      <circle cx="110" cy="110" r="88" fill="#fef3c7"/>
      <!-- Legs -->
      <rect x="66" y="142" width="22" height="26" rx="10" fill="#4ade80" stroke="#1d1d35" stroke-width="4"/>
      <rect x="122" y="142" width="22" height="26" rx="10" fill="#4ade80" stroke="#1d1d35" stroke-width="4"/>
      <!-- Tail -->
      <path d="M52 132 L34 138 L52 144 Z" fill="#4ade80" stroke="#1d1d35" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Head -->
      <path d="M148 122 Q162 96 180 100 Q196 104 192 124 Q188 138 152 138 Z" fill="#4ade80" stroke="#1d1d35" stroke-width="4"/>
      <circle cx="176" cy="110" r="4.5" fill="#1d1d35"/>
      <path d="M174 124 Q182 128 188 122" fill="none" stroke="#1d1d35" stroke-width="3" stroke-linecap="round"/>
      <!-- Shell -->
      <path d="M48 140 C48 80 158 80 158 140 Z" fill="#16a34a" stroke="#1d1d35" stroke-width="4" stroke-linejoin="round"/>
      <!-- Shell Pattern -->
      <polygon points="103,94 122,108 115,128 91,128 84,108" fill="#ffd23f" stroke="#1d1d35" stroke-width="3"/>
      <path d="M44 140 H162" stroke="#ffd23f" stroke-width="10" stroke-linecap="round"/>
      <path d="M44 140 H162" stroke="#1d1d35" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `,

  word_suea: `
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ภาพการ์ตูนเสือ">
      <circle cx="110" cy="110" r="88" fill="#ffedd5"/>
      <!-- Ears -->
      <circle cx="62" cy="64" r="22" fill="#ff8a3d" stroke="#1d1d35" stroke-width="4"/>
      <circle cx="62" cy="66" r="11" fill="#ffd23f"/>
      <circle cx="158" cy="64" r="22" fill="#ff8a3d" stroke="#1d1d35" stroke-width="4"/>
      <circle cx="158" cy="66" r="11" fill="#ffd23f"/>
      <!-- Face -->
      <circle cx="110" cy="114" r="60" fill="#ff8a3d" stroke="#1d1d35" stroke-width="4"/>
      <!-- Cheeks White Patch -->
      <ellipse cx="94" cy="132" rx="22" ry="18" fill="#fff7ed"/>
      <ellipse cx="126" cy="132" rx="22" ry="18" fill="#fff7ed"/>
      <!-- Stripes -->
      <path d="M110 56 V76 M94 62 L99 78 M126 62 L121 78" stroke="#1d1d35" stroke-width="5" stroke-linecap="round"/>
      <path d="M54 110 H72 M56 124 H70 M166 110 H148 M164 124 H150" stroke="#1d1d35" stroke-width="5" stroke-linecap="round"/>
      <!-- Eyes -->
      <circle cx="88" cy="104" r="7" fill="#1d1d35"/>
      <circle cx="86" cy="102" r="2.3" fill="#ffffff"/>
      <circle cx="132" cy="104" r="7" fill="#1d1d35"/>
      <circle cx="130" cy="102" r="2.3" fill="#ffffff"/>
      <!-- Nose & Mouth -->
      <polygon points="110,126 101,116 119,116" fill="#ff5d8f" stroke="#1d1d35" stroke-width="3" stroke-linejoin="round"/>
      <path d="M110 126 V134 M98 134 Q104 142 110 134 Q116 142 122 134" fill="none" stroke="#1d1d35" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Whiskers -->
      <path d="M48 134 L76 130 M48 144 L76 138 M172 134 L144 130 M172 144 L144 138" stroke="#1d1d35" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  `,

  word_kai: `
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ภาพการ์ตูนไก่">
      <circle cx="110" cy="110" r="88" fill="#fef9c3"/>
      <!-- Comb -->
      <path d="M90 54 C88 38 104 38 106 50 C110 34 128 38 124 54 C136 46 144 60 130 68 Z" fill="#ff4d4d" stroke="#1d1d35" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Legs -->
      <path d="M94 156 V176 M84 176 H102 M126 156 V176 M116 176 H134" stroke="#ff8a3d" stroke-width="5" stroke-linecap="round"/>
      <!-- Body -->
      <ellipse cx="110" cy="118" rx="48" ry="44" fill="#ffffff" stroke="#1d1d35" stroke-width="4"/>
      <!-- Wing -->
      <path d="M74 114 Q64 138 92 140 Q100 126 90 112 Z" fill="#fde68a" stroke="#1d1d35" stroke-width="3.5"/>
      <!-- Beak & Wattle -->
      <polygon points="154,96 176,104 154,112" fill="#ff8a3d" stroke="#1d1d35" stroke-width="3.5" stroke-linejoin="round"/>
      <ellipse cx="146" cy="118" rx="7" ry="10" fill="#ff4d4d" stroke="#1d1d35" stroke-width="3"/>
      <!-- Eye & Cheek -->
      <circle cx="134" cy="94" r="6" fill="#1d1d35"/>
      <circle cx="132" cy="92" r="2" fill="#ffffff"/>
      <ellipse cx="122" cy="108" rx="8" ry="5" fill="#ff7aa8" opacity="0.65"/>
    </svg>
  `,

  word_ruea: `
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ภาพการ์ตูนเรือ">
      <circle cx="110" cy="110" r="88" fill="#e0f2fe"/>
      <!-- Mast -->
      <line x1="108" y1="42" x2="108" y2="128" stroke="#7a3e19" stroke-width="6" stroke-linecap="round"/>
      <!-- Main Sail -->
      <path d="M112 46 Q162 76 158 118 H112 Z" fill="#ffd23f" stroke="#1d1d35" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Small Sail -->
      <path d="M104 58 L64 118 H104 Z" fill="#ff5d8f" stroke="#1d1d35" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Flag -->
      <path d="M108 42 L130 49 L108 56 Z" fill="#1fcf96" stroke="#1d1d35" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Boat Hull -->
      <path d="M46 126 H174 L156 158 H64 Z" fill="#a65c2e" stroke="#1d1d35" stroke-width="4" stroke-linejoin="round"/>
      <line x1="56" y1="140" x2="164" y2="140" stroke="#ffd23f" stroke-width="4"/>
      <!-- Waves -->
      <path d="M32 160 Q52 148 72 160 T112 160 T152 160 T188 160" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>
      <path d="M42 174 Q62 164 82 174 T122 174 T162 174" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
    </svg>
  `,

  word_dao: `
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ภาพการ์ตูนดาว">
      <circle cx="110" cy="110" r="88" fill="#1e1b4b"/>
      <!-- Background tiny stars -->
      <circle cx="52" cy="64" r="4" fill="#ffffff"/>
      <circle cx="172" cy="70" r="3.5" fill="#ffd23f"/>
      <circle cx="56" cy="158" r="3.5" fill="#5ce1e6"/>
      <circle cx="164" cy="156" r="4" fill="#ffffff"/>
      <!-- Smiling Golden Star -->
      <polygon points="110,36 130,82 180,86 142,118 154,168 110,142 66,168 78,118 40,86 90,82"
        fill="#ffd23f" stroke="#1d1d35" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="94" cy="104" r="6" fill="#1d1d35"/>
      <circle cx="92" cy="102" r="2" fill="#ffffff"/>
      <circle cx="126" cy="104" r="6" fill="#1d1d35"/>
      <circle cx="124" cy="102" r="2" fill="#ffffff"/>
      <ellipse cx="83" cy="116" rx="7" ry="4.5" fill="#ff7aa8" opacity="0.75"/>
      <ellipse cx="137" cy="116" rx="7" ry="4.5" fill="#ff7aa8" opacity="0.75"/>
      <path d="M99 120 Q110 130 121 120" fill="none" stroke="#1d1d35" stroke-width="4" stroke-linecap="round"/>
    </svg>
  `,

  // === 11 Additional Cover SVGs for Grades ป.1–ม.3 ===
  cover_story: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="นิทานวรรณคดี ป.1">
      <!-- Sparkles -->
      <path d="M36 42l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="#ffd23f"/>
      <path d="M184 34l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ff5d8f"/>
      <!-- Open Book Cover -->
      <path d="M30 62 L110 74 L190 62 V146 L110 158 L30 146 Z" fill="#1fcf96" stroke="#1d1d35" stroke-width="4" stroke-linejoin="round"/>
      <!-- Left & Right Pages -->
      <path d="M38 52 Q74 44 110 62 V146 Q74 132 38 138 Z" fill="#fffdf5" stroke="#1d1d35" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M182 52 Q146 44 110 62 V146 Q146 132 182 138 Z" fill="#fffdf5" stroke="#1d1d35" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Cute Star on Left Page -->
      <polygon points="74,78 80,92 94,94 84,104 86,118 74,111 62,118 64,104 54,94 68,92" fill="#ffd23f" stroke="#1d1d35" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Text Lines & Leaf on Right Page -->
      <line x1="126" y1="78" x2="168" y2="74" stroke="#ff5d8f" stroke-width="4" stroke-linecap="round"/>
      <line x1="126" y1="94" x2="164" y2="90" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <line x1="126" y1="110" x2="156" y2="107" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      <!-- Bookmark Ribbon -->
      <path d="M104 64 H116 V164 L110 154 L104 164 Z" fill="#ff5d8f" stroke="#1d1d35" stroke-width="2.5"/>
    </svg>
  `,

  cover_tones: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ไตรยางศ์ อักษร 3 หมู่">
      <!-- Floating Tone Marks -->
      <text x="56" y="42" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="24" fill="#ff5d8f">่</text>
      <text x="110" y="34" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="24" fill="#1746c7">้</text>
      <text x="164" y="42" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="24" fill="#1fcf96">๊</text>
      <!-- 3 Tiered Pillars -->
      <rect x="24" y="48" width="52" height="106" rx="14" fill="#ff5d8f" stroke="#1d1d35" stroke-width="3.5"/>
      <text x="50" y="92" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="16" fill="#ffffff">สูง</text>
      <text x="50" y="122" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="20" fill="#ffd23f">ข</text>

      <rect x="84" y="64" width="52" height="90" rx="14" fill="#ffd23f" stroke="#1d1d35" stroke-width="3.5"/>
      <text x="110" y="102" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="16" fill="#1d1d35">กลาง</text>
      <text x="110" y="132" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="20" fill="#1746c7">ก</text>

      <rect x="144" y="80" width="52" height="74" rx="14" fill="#1fcf96" stroke="#1d1d35" stroke-width="3.5"/>
      <text x="170" y="114" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="16" fill="#ffffff">ต่ำ</text>
      <text x="170" y="140" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="20" fill="#1d1d35">ช</text>
    </svg>
  `,

  cover_rhyme: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="คำคล้องจองหรรษา">
      <!-- Linking Golden Ribbon -->
      <path d="M72 82 Q110 132 148 82" fill="none" stroke="#ffd23f" stroke-width="8" stroke-linecap="round"/>
      <path d="M72 82 Q110 132 148 82" fill="none" stroke="#1d1d35" stroke-width="2.5" stroke-dasharray="5 5"/>
      <!-- Left Balloon -->
      <ellipse cx="66" cy="70" rx="34" ry="40" fill="#ff5d8f" stroke="#1d1d35" stroke-width="3.5"/>
      <ellipse cx="52" cy="54" rx="7" ry="12" transform="rotate(-20 52 54)" fill="#ffffff" opacity="0.45"/>
      <text x="66" y="78" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="22" fill="#ffffff">กา</text>
      <!-- Right Balloon -->
      <ellipse cx="154" cy="70" rx="34" ry="40" fill="#38bdf8" stroke="#1d1d35" stroke-width="3.5"/>
      <ellipse cx="140" cy="54" rx="7" ry="12" transform="rotate(-20 140 54)" fill="#ffffff" opacity="0.45"/>
      <text x="154" y="78" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="22" fill="#1d1d35">ตา</text>
      <!-- Strings -->
      <path d="M66 110 Q60 136 70 162" fill="none" stroke="#0d2f91" stroke-width="3" stroke-linecap="round"/>
      <path d="M154 110 Q160 136 150 162" fill="none" stroke="#0d2f91" stroke-width="3" stroke-linecap="round"/>
      <!-- Music Notes -->
      <circle cx="106" cy="40" r="6" fill="#ffd23f" stroke="#1d1d35" stroke-width="2.5"/>
      <path d="M112 40 V20 L126 24 V38" fill="none" stroke="#1d1d35" stroke-width="3" stroke-linecap="round"/>
      <circle cx="122" cy="38" r="5" fill="#ffd23f" stroke="#1d1d35" stroke-width="2.5"/>
    </svg>
  `,

  cover_lit_p3: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="วรรณคดีลำนำ ป.3">
      <!-- Tree Canopy -->
      <rect x="142" y="92" width="18" height="62" rx="6" fill="#a65c2e" stroke="#1d1d35" stroke-width="3.5"/>
      <circle cx="151" cy="68" r="36" fill="#1fcf96" stroke="#1d1d35" stroke-width="3.5"/>
      <circle cx="132" cy="76" r="22" fill="#34d399"/>
      <!-- Cute Bunny -->
      <ellipse cx="64" cy="54" rx="9" ry="24" transform="rotate(-10 64 54)" fill="#ffffff" stroke="#1d1d35" stroke-width="3.5"/>
      <ellipse cx="86" cy="54" rx="9" ry="24" transform="rotate(10 86 54)" fill="#ffffff" stroke="#1d1d35" stroke-width="3.5"/>
      <circle cx="75" cy="96" r="28" fill="#ffffff" stroke="#1d1d35" stroke-width="3.5"/>
      <circle cx="65" cy="92" r="4" fill="#1d1d35"/>
      <circle cx="85" cy="92" r="4" fill="#1d1d35"/>
      <polygon points="75,103 70,98 80,98" fill="#ff5d8f"/>
      <!-- Basket & Chick -->
      <path d="M46 132 H108 L100 158 H54 Z" fill="#ffd23f" stroke="#1d1d35" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M34 158 H188" stroke="#10b981" stroke-width="7" stroke-linecap="round"/>
    </svg>
  `,

  cover_wordtypes: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ชนิดของคำ 4 ประเภท">
      <rect x="28" y="28" width="76" height="54" rx="14" fill="#ff5d8f" stroke="#1d1d35" stroke-width="3.5"/>
      <text x="66" y="61" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="18" fill="#ffffff">นาม</text>

      <rect x="116" y="28" width="76" height="54" rx="14" fill="#38bdf8" stroke="#1d1d35" stroke-width="3.5"/>
      <text x="154" y="61" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="18" fill="#1d1d35">สรรพ</text>

      <rect x="28" y="96" width="76" height="54" rx="14" fill="#1fcf96" stroke="#1d1d35" stroke-width="3.5"/>
      <text x="66" y="129" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="18" fill="#ffffff">กริยา</text>

      <rect x="116" y="96" width="76" height="54" rx="14" fill="#ffd23f" stroke="#1d1d35" stroke-width="3.5"/>
      <text x="154" y="129" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="18" fill="#1d1d35">วิเศษณ์</text>
      <!-- Center Connector -->
      <circle cx="110" cy="89" r="14" fill="#ffffff" stroke="#1d1d35" stroke-width="3.5"/>
      <text x="110" y="95" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="15" fill="#1746c7">4</text>
    </svg>
  `,

  cover_sudsakorn: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="สุดสาคร เกาะแก้วพิสดาร">
      <!-- Magic Waves -->
      <path d="M22 142 Q50 124 78 142 T134 142 T194 142" fill="none" stroke="#0284c7" stroke-width="8" stroke-linecap="round"/>
      <path d="M32 158 Q60 142 88 158 T144 158 T188 158" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
      <!-- Chibi Dragon-Horse Silhouette -->
      <path d="M72 132 C66 106 78 74 102 68 C108 52 124 48 134 58 C144 66 138 82 126 84 C132 100 132 118 126 134 Z" fill="#4338ca" stroke="#1d1d35" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="122" cy="64" r="3.5" fill="#ffd23f"/>
      <!-- Magic Staff -->
      <line x1="158" y1="34" x2="148" y2="132" stroke="#a65c2e" stroke-width="6" stroke-linecap="round"/>
      <circle cx="158" cy="34" r="12" fill="#ffd23f" stroke="#1d1d35" stroke-width="3"/>
      <path d="M158 14l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ff5d8f"/>
    </svg>
  `,

  cover_sangthong: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="สังข์ทอง ป.5">
      <!-- Lotus Waves -->
      <path d="M36 144 Q110 120 184 144" fill="none" stroke="#ff5d8f" stroke-width="8" stroke-linecap="round"/>
      <!-- Golden Conch Shell -->
      <ellipse cx="110" cy="96" rx="52" ry="38" fill="#ffd23f" stroke="#1d1d35" stroke-width="4"/>
      <path d="M160 96 L186 84 L176 112 Z" fill="#ff9f43" stroke="#1d1d35" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M76 72 Q96 96 76 122 M98 62 Q118 96 98 130 M122 64 Q138 96 122 128" fill="none" stroke="#d97706" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Glow & Sparkles -->
      <path d="M50 42l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#ffffff"/>
      <path d="M168 38l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffd23f"/>
    </svg>
  `,

  cover_onet: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="พิชิต O-NET ป.6">
      <!-- Clipboard -->
      <rect x="48" y="34" width="102" height="126" rx="14" fill="#ffffff" stroke="#1d1d35" stroke-width="4"/>
      <rect x="76" y="22" width="46" height="22" rx="8" fill="#ff8a3d" stroke="#1d1d35" stroke-width="3.5"/>
      <text x="99" y="80" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="24" fill="#1746c7">O-NET</text>
      <line x1="68" y1="102" x2="130" y2="102" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>
      <line x1="68" y1="120" x2="118" y2="120" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>
      <!-- Gold Medal -->
      <polygon points="146,120 134,162 148,154 156,166" fill="#ff5d8f" stroke="#1d1d35" stroke-width="2.5"/>
      <polygon points="164,120 176,162 162,154 154,166" fill="#ff5d8f" stroke="#1d1d35" stroke-width="2.5"/>
      <circle cx="155" cy="106" r="28" fill="#ffd23f" stroke="#1d1d35" stroke-width="4"/>
      <text x="155" y="114" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="20" fill="#1d1d35">A+</text>
    </svg>
  `,

  cover_ramakien: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="รามเกียรติ์">
      <!-- Golden Thai Crown (Chada) -->
      <path d="M110 18 L122 52 L144 68 L148 92 L72 92 L76 68 L98 52 Z" fill="#ffd23f" stroke="#1d1d35" stroke-width="4" stroke-linejoin="round"/>
      <rect x="68" y="88" width="84" height="16" rx="7" fill="#ff9f43" stroke="#1d1d35" stroke-width="3.5"/>
      <circle cx="110" cy="74" r="7" fill="#ff5d8f" stroke="#1d1d35" stroke-width="2.5"/>
      <!-- Bow & Arrow -->
      <path d="M46 116 Q110 156 174 116" fill="none" stroke="#1fcf96" stroke-width="7" stroke-linecap="round"/>
      <line x1="46" y1="116" x2="174" y2="116" stroke="#1d1d35" stroke-width="3"/>
      <line x1="110" y1="106" x2="110" y2="162" stroke="#ff5d8f" stroke-width="5" stroke-linecap="round"/>
      <polygon points="110,168 102,154 118,154" fill="#ff5d8f" stroke="#1d1d35" stroke-width="2.5"/>
    </svg>
  `,

  cover_loanwords: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="คำยืมภาษาต่างประเทศ">
      <!-- Globe -->
      <circle cx="110" cy="96" r="54" fill="#38bdf8" stroke="#1d1d35" stroke-width="4"/>
      <ellipse cx="110" cy="96" rx="26" ry="54" fill="none" stroke="#ffffff" stroke-width="3"/>
      <line x1="56" y1="96" x2="164" y2="96" stroke="#ffffff" stroke-width="3"/>
      <path d="M64 72 H156 M64 120 H156" fill="none" stroke="#ffffff" stroke-width="2.5"/>
      <!-- Speech Bubbles -->
      <rect x="20" y="28" width="66" height="34" rx="12" fill="#ffd23f" stroke="#1d1d35" stroke-width="3"/>
      <text x="53" y="51" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="15" fill="#1d1d35">ไทย</text>
      <rect x="134" y="28" width="68" height="34" rx="12" fill="#ff5d8f" stroke="#1d1d35" stroke-width="3"/>
      <text x="168" y="51" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="14" fill="#ffffff">ABC</text>
      <rect x="130" y="132" width="70" height="30" rx="12" fill="#1fcf96" stroke="#1d1d35" stroke-width="3"/>
      <text x="165" y="152" text-anchor="middle" font-family="Mitr, sans-serif" font-weight="700" font-size="13" fill="#ffffff">บาลี</text>
    </svg>
  `,

  cover_imagery: `
    <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="โวหารภาพพจน์ ม.2">
      <!-- Painter Palette / Card -->
      <rect x="40" y="40" width="112" height="104" rx="18" fill="#ffffff" stroke="#1d1d35" stroke-width="4"/>
      <path d="M56 122 Q86 80 110 106 T138 66" fill="none" stroke="#ff5d8f" stroke-width="6" stroke-linecap="round"/>
      <polygon points="74,60 79,71 91,72 82,80 84,92 74,86 64,92 66,80 57,72 69,71" fill="#ffd23f" stroke="#1d1d35" stroke-width="2.5"/>
      <!-- Brush -->
      <g transform="translate(132, 34) rotate(28)">
        <rect x="10" y="34" width="14" height="72" rx="7" fill="#ff8a3d" stroke="#1d1d35" stroke-width="3.5"/>
        <path d="M10 34 C6 12 28 12 24 34 Z" fill="#8b5cf6" stroke="#1d1d35" stroke-width="3.5"/>
      </g>
      <path d="M180 120l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="#ffd23f"/>
    </svg>
  `,

  // === Helper UI SVGs ===
  door_locked: `
    <svg viewBox="0 0 180 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ประตูล็อก">
      <path d="M22 206 V78 C22 20 158 20 158 78 V206 Z" fill="#5c3317" stroke="#1d1d35" stroke-width="5"/>
      <path d="M36 206 V82 C36 38 144 38 144 82 V206 Z" fill="#a65c2e" stroke="#1d1d35" stroke-width="3.5"/>
      <line x1="72" y1="50" x2="72" y2="206" stroke="#7a3e19" stroke-width="3"/>
      <line x1="108" y1="50" x2="108" y2="206" stroke="#7a3e19" stroke-width="3"/>
      <path d="M64 102 V82 C64 62 116 62 116 82 V102 Z" fill="#1d1d35" stroke="#ffd23f" stroke-width="3"/>
      <rect x="64" y="136" width="52" height="42" rx="10" fill="#ffd23f" stroke="#1d1d35" stroke-width="4"/>
      <path d="M74 136 V122 C74 108 106 108 106 122 V136" fill="none" stroke="#ffd23f" stroke-width="8" stroke-linecap="round"/>
      <circle cx="90" cy="153" r="5" fill="#1d1d35"/>
      <path d="M87 156h6l2 12h-10z" fill="#1d1d35"/>
    </svg>
  `,

  door_unlocked: `
    <svg viewBox="0 0 180 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ประตูปลดล็อกแล้ว">
      <path d="M22 206 V78 C22 20 158 20 158 78 V206 Z" fill="#5c3317" stroke="#1d1d35" stroke-width="5"/>
      <path d="M36 206 V82 C36 38 144 38 144 82 V206 Z" fill="#1fcf96" stroke="#1d1d35" stroke-width="3.5"/>
      <path d="M64 102 V82 C64 62 116 62 116 82 V102 Z" fill="#fffbeb" stroke="#1d1d35" stroke-width="3"/>
      <rect x="64" y="138" width="52" height="42" rx="10" fill="#ffd23f" stroke="#1d1d35" stroke-width="4"/>
      <path d="M74 138 V116 C74 102 106 102 106 116" fill="none" stroke="#ffd23f" stroke-width="8" stroke-linecap="round"/>
      <path d="M78 158 L87 167 L104 149" fill="none" stroke="#1d1d35" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,

  trophy: `
    <svg viewBox="0 0 180 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ถ้วยรางวัล">
      <path d="M48 36 H24 C18 36 16 66 38 74 L52 78" fill="none" stroke="#ffd23f" stroke-width="9" stroke-linecap="round"/>
      <path d="M132 36 H156 C162 36 164 66 142 74 L128 78" fill="none" stroke="#ffd23f" stroke-width="9" stroke-linecap="round"/>
      <path d="M46 24 H134 V68 C134 98 114 114 90 114 C66 114 46 98 46 68 Z" fill="#ffd23f" stroke="#1d1d35" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="81" y="112" width="18" height="22" fill="#ff9f43" stroke="#1d1d35" stroke-width="4"/>
      <rect x="54" y="132" width="72" height="18" rx="7" fill="#0d2f91" stroke="#1d1d35" stroke-width="4"/>
      <polygon points="90,42 96,56 112,58 100,68 103,83 90,76 77,83 80,68 68,58 84,56" fill="#ffffff"/>
    </svg>
  `
};
