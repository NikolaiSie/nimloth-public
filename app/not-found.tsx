import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="container page">
      <h1 className="page-title">Page not found</h1>
      <p>
        The page may have moved, or the post may not be published yet.{" "}
        <Link href="/">Go to the home page</Link>.
      </p>
    </div>
  );
}
