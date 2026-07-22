import Link from "next/link";

export default function NotFound() {
    return (
        <main className="error-main">
            <section>
                <h1>Signal Not Found</h1>

                <p>
                    The requested Batcave
                    resource does not exist.
                </p>

                <Link href="/">
                    Return to Asset Tracker
                </Link>
            </section>
        </main>
    );
}