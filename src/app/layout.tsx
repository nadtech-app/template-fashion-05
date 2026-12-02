import Script from "next/script";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import SiteScripts from "@/components/site-scripts";
import "./globals.css";

export const metadata: Metadata = { title: "EGA Kids", icons: "/favicon.ico" };

const credit = '<p style="text-align:center;padding:12px 16px;font-size:14px"><a href="https://nadtech.app/">Design &amp; development by NAD</a> · <a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a></p>';
const footer = site.footer.replace("</body></html>", "").replace("</footer>", credit + "</footer>");

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" /><link rel="stylesheet" href="/fa-icon-size.css" />
        {site.stylesheets.map((href) => (
          // eslint-disable-next-line @next/next/no-css-tags
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body className={site.bodyClass}>
        <script src="/demo-form.js" async />
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: site.header }} />
        {children}
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: footer }} />
        <SiteScripts />
        <Script src="/gsap-fx.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
