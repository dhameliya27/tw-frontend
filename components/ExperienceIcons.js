// import Image from 'next/image';

// /** Small illustrations for the "Find your next experience" tiles (inline SVG, no extra image files). */
// export function ExperienceIcon({ name, className }) {
//   if (name === 'hero-events') {
//     return (
//       <span className={className} aria-hidden="true">
//         <Image src="/images/brand/ticket-icon.png" alt="" width={220} height={215} />
//         <svg viewBox="0 0 80 150" width="80" height="150">
//           <defs>
//             <linearGradient id="mic" x1="0" x2="1"><stop offset="0" stopColor="#7a5a1c" /><stop offset=".5" stopColor="#e6c36a" /><stop offset="1" stopColor="#6b4a12" /></linearGradient>
//           </defs>
//           <rect x="18" y="4" width="44" height="72" rx="22" fill="url(#mic)" />
//           {[20, 32, 44, 56].map((y) => <line key={y} x1="18" x2="62" y1={y} y2={y} stroke="#3a2808" strokeOpacity=".45" />)}
//           <path d="M10 56c0 22 14 34 30 34s30-12 30-34" fill="none" stroke="#c9a24a" strokeWidth="5" strokeLinecap="round" />
//           <rect x="36" y="88" width="8" height="38" fill="#a98230" />
//           <ellipse cx="40" cy="134" rx="26" ry="8" fill="#6b4a12" />
//         </svg>
//       </span>
//     );
//   }
//   const common = { viewBox: '0 0 64 64', width: 64, height: 64, className, 'aria-hidden': true };
//   if (name === 'movies')
//     return (
//       <svg {...common}>
//         <circle cx="22" cy="18" r="12" fill="#4a4a4f" /><circle cx="44" cy="18" r="12" fill="#4a4a4f" />
//         {[[18, 14], [26, 14], [22, 22], [40, 14], [48, 14], [44, 22]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#d9d9de" />)}
//         <rect x="8" y="30" width="38" height="24" rx="5" fill="#2f2f33" /><path d="M46 38l12-6v22l-12-6z" fill="#5a5a60" />
//         <circle cx="18" cy="42" r="4" fill="#e0201f" />
//       </svg>
//     );
//   if (name === 'concerts')
//     return (
//       <svg {...common}>
//         <rect x="6" y="40" width="52" height="16" rx="6" fill="#7fb35a" />
//         <rect x="14" y="14" width="36" height="24" rx="3" fill="#e9eef2" stroke="#94a3b0" strokeWidth="2" />
//         <circle cx="32" cy="26" r="6" fill="#a8d938" />
//         <circle cx="10" cy="34" r="8" fill="#4e9a3a" /><circle cx="54" cy="34" r="8" fill="#4e9a3a" />
//       </svg>
//     );
//   if (name === 'comedy')
//     return (
//       <svg {...common}>
//         <rect x="14" y="4" width="36" height="52" rx="4" fill="#3b1d5a" stroke="#f2b533" strokeWidth="3" />
//         <circle cx="32" cy="28" r="12" fill="#f2b533" />
//         <circle cx="27" cy="25" r="1.8" fill="#3b1d5a" /><circle cx="37" cy="25" r="1.8" fill="#3b1d5a" />
//         <path d="M25 31q7 8 14 0" stroke="#3b1d5a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
//         <rect x="22" y="48" width="20" height="4" rx="2" fill="#f2b533" />
//       </svg>
//     );
//   if (name === 'workshops')
//     return (
//       <svg {...common}>
//         <rect x="6" y="46" width="48" height="10" rx="3" fill="#d6a46a" />
//         <rect x="12" y="8" width="26" height="34" rx="2" fill="#fff" stroke="#c98d4b" strokeWidth="2.5" />
//         <path d="M17 32l7-9 5 6 4-4 5 7z" fill="#79a9d6" />
//         <circle cx="48" cy="26" r="8" fill="#ffd45e" /><rect x="45" y="33" width="6" height="5" rx="1" fill="#c98d4b" />
//       </svg>
//     );
//   return null;
// }


import Image from 'next/image';

/** Experience tile icons using SVG files from public/images/home */
export function ExperienceIcon({ name, className }) {
  if (name === 'hero-events') {
    return (
      <span className={className} aria-hidden="true">
        <Image
          src="/images/brand/ticket-icon.png"
          alt=""
          width={220}
          height={215}
        />
      </span>
    );
  }

  const icons = {
    movies: '/images/home/camra.svg',
    concerts: '/images/home/consart.svg',
    comedy: '/images/home/comady.svg',
    workshops: '/images/home/idia.svg',
  };

  const iconSrc = icons[name];

  if (!iconSrc) return null;

  return (
    <Image
      src={iconSrc}
      alt=""
      width={64}
      height={64}
      className={className}
      aria-hidden="true"
    />
  );
}
