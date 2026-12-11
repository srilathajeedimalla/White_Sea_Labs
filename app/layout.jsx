import '../src/styles/global.css';

export const metadata = {
  title: 'White Sea Labs — Web, Mobile, AI & Growth Services',
  description:
    'White Sea Labs builds web applications, mobile apps, AI agents, workflow automations, and SEO/AEO improvements around your business goals.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..700;1,9..40,300..700&family=Playfair+Display:ital,wght@0,400..600;1,400..600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
