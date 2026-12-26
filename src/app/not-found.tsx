import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <h1 className="title-1">This page doesn&apos;t exist</h1>
      <p className="lead mt-5">It may have moved. My projects are all on the Work page.</p>
      <Link href="/projects" className="btn btn-main mt-8">
        See my work
      </Link>
    </div>
  );
}
