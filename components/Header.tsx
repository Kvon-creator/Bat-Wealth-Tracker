type HeaderProps = {
    onLogout: () => void;
};

export default function Header({
    onLogout
}: HeaderProps) {
    return (
        <header>
            <h1>
                Wayne Enterprises Asset Tracker
            </h1>

            <p>
                Authorized Batcave financial systems
            </p>

            <button
                type="button"
                className="logout-button"
                onClick={onLogout}
            >
                Log Out
            </button>
        </header>
    );
}