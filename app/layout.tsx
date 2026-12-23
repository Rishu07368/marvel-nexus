import "./globals.css";

export const metadata = { title: "Marvel Nexus", description: "An unofficial fan atlas of the Marvel fictional universe." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
