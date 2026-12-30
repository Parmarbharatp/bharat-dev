import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-head tall dark-top"><div className="wrap"><h1>This page does not exist</h1><p className="lead">The address may be old or have a typing mistake.</p><div className="actions"><Link className="button" href="/">Go to the home page</Link><Link className="button ghost" href="/work">See my work</Link></div></div></section>
  );
}
