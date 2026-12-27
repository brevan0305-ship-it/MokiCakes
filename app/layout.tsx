import Link from "next/link";
import "./globals.css";

export const metadata = { title: "Moki Cakes" };

const links = [
  ["/", "Home"],
  ["/shop", "Shop"],
  ["/custom-cakes", "Custom Cakes"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

function Brand() {
  return <Link href="/" className="wordmark">Moki <em>Cakes</em></Link>;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col">
        <header className="border-b border-petal/60">
          <div className="shell flex flex-col items-center justify-between gap-3 py-stack md:flex-row">
            <Brand />
            <nav aria-label="Main" className="flex flex-wrap items-center justify-center gap-x-4 text-sm md:gap-x-9">
              {links.map(([href, label]) => (
                <Link key={href} href={href} className="py-3 hover:underline underline-offset-8">
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="shell grid flex-1 items-center py-section">{children}</main>
        <footer className="bg-blush">
          <div className="shell flex flex-col items-center justify-between gap-4 py-8 text-sm sm:flex-row">
            <Brand />
            <small className="text-sm text-muted">© {new Date().getFullYear()} Moki Cakes</small>
            <Link href="/contact" className="text-berry underline underline-offset-4">Get in touch</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
