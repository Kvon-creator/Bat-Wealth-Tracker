import LoadingSkeleton from "@/components/LoadingSkeleton";

export default function Loading() {
    return (
        <>
            <header>
                <h1>
                    Wayne Enterprises Asset Tracker
                </h1>

                <p>
                    Accessing Batcave records
                </p>
            </header>

            <main>
                <LoadingSkeleton />
                <LoadingSkeleton />
            </main>
        </>
    );
}