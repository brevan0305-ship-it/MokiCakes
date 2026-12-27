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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col">
        <header className="border-b border-rose-100">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-6 md:flex-row">
            <Link href="/" className="font-serif text-3xl font-bold tracking-tight">
              Moki Cakes
            </Link>
            <nav aria-label="Main" className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm sm:gap-x-8">
              {links.map(([href, label]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="grid flex-1 place-items-center px-6 py-20 text-center">
          <div className="max-w-2xl">{children}</div>
        </main>
        <footer className="border-t border-rose-100 py-6 text-center text-sm">
          © {new Date().getFullYear()} Moki Cakes
        </footer>
      </body>
    </html>
  );
}
