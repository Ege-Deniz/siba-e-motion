import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="mono kicker">404</p>
      <h1>This page is not on the floor.</h1>
      <p>
        <Link href="/en">Return to the studio</Link>
      </p>
    </main>
  );
}
