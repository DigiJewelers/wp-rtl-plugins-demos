import Link from "next/link";

export default function Home() {
  return (
    <div style={{direction:'ltr'}}>
      <main>
        <h2>Hi!</h2>
        <ul>
        <li><Link href='/lumise'>Lumise</Link></li>
        <li><Link href='/bookly-seo'>BookYar</Link></li>
        <li><Link href='/connect-yar'>ConnectYar</Link></li>
        </ul>
        <div>{process.env.NEXT_PUBLIC_APP_VERSION}</div>
      </main>
    </div>
  );
}
