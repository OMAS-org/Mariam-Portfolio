import type { Metadata } from 'next';
import '../css/tokens.css';
import './portfolio.css';
import './admin.css';

export const metadata: Metadata = {
  title: 'Mariam Sayed — Computer Science Portfolio',
  description:
    'Portfolio of Mariam Sayed, Computer Science student at the Faculty of Computers and Artificial Intelligence, Cairo University.',
};

const THEME_INIT_SCRIPT = `(function(){try{document.documentElement.classList.add('js');var k='mariam-portfolio-theme';var s=localStorage.getItem(k);var t=(s==='light'||s==='dark')?s:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content="#f4efe5" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
