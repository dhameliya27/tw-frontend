import '@fontsource-variable/figtree';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/archivo/wdth-italic.css';
import '@fontsource/bebas-neue/latin-400.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';

export const metadata = {
  title: { default: 'Ticketwale – Events, movies, sports & experiences', template: '%s | Ticketwale' },
  description: "India's platform for discovering events, sports and experiences.",
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f100e' },
  ],
};

/* Runs before first paint: saved choice wins, otherwise the system preference. */
const themeScript = `(function(){try{var s=localStorage.getItem('tw-theme');var t=s==='dark'||s==='light'?s:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="tw-skip" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
