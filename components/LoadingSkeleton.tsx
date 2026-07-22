export default function LoadingSkeleton() {
    return (
        <section
            className="asset-section"
            aria-label="Loading equipment"
            aria-busy="true"
        >
            <h2>
                Loading Batcave Records
            </h2>

            <div className="skeleton"></div>
            <div className="skeleton"></div>
            <div className="skeleton"></div>
        </section>
    );
}