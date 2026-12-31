import type { Metadata } from 'next';
import '../css/tokens.css';
import './portfolio.css';
import './admin.css';

export const metadata: Metadata = {
  title: 'Mariam Sayed Portfolio',
  description:
    'Portfolio of Mariam Sayed, Computer Science student at Cairo University focused on backend development, AI integration, and software testing.',
  icons: {
    icon: '/assets/branding/msr-icon.svg',
  },
};

const THEME_INIT_SCRIPT = `(function(){try{document.documentElement.classList.add('js');var k='mariam-portfolio-theme';var s=localStorage.getItem(k);var t=(s==='light'||s==='dark')?s:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='dark'?'#18112b':'#f6f7fb');}catch(e){document.documentElement.dataset.theme='light';}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content="#f6f7fb" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
