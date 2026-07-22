"use client";

import { useEffect } from "react";

type ErrorPageProps = {
    error: Error & {
        digest?: string;
    };
    reset: () => void;
};

export default function ErrorPage({
    error,
    reset
}: ErrorPageProps) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="error-main">
            <section>
                <h1>Batcomputer Error</h1>

                <p>
                    The system encountered an
                    unexpected problem.
                </p>

                <button
                    type="button"
                    onClick={reset}
                >
                    Try Again
                </button>
            </section>
        </main>
    );
}