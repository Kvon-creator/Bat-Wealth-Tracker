import type { Asset } from "/workspaces/Bat-Wealth-Tracker/types/asset.ts";

type AssetListProps = {
    assets: Asset[];
    onEdit: (asset: Asset) => void;
    onDelete: (id: number) => void;
};

export default function AssetList({
    assets,
    onEdit,
    onDelete
}: AssetListProps) {
    const total = assets.reduce(
        (currentTotal, asset) => {
            return (
                currentTotal +
                Number(asset.value)
            );
        },
        0
    );

    return (
        <section className="asset-section">
            <h2>Equipment Inventory</h2>

            {assets.length === 0 ? (
                <p>
                    No equipment has been recorded.
                </p>
            ) : (
                <ul>
                    {assets.map((asset) => {
                        return (
                            <li key={asset.id}>
                                <span>
                                    <strong>
                                        {asset.name}
                                    </strong>

                                    {" | "}

                                    {asset.type}

                                    {" | $"}

                                    {Number(
                                        asset.value
                                    ).toLocaleString(
                                        "en-US",
                                        {
                                            minimumFractionDigits:
                                                2,
                                            maximumFractionDigits:
                                                2
                                        }
                                    )}
                                </span>

                                <div className="asset-buttons">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            onEdit(
                                                asset
                                            );
                                        }}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className="delete-button"
                                        onClick={() => {
                                            onDelete(
                                                asset.id
                                            );
                                        }}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}

            <h3>
                Total Resources: $
                {total.toLocaleString(
                    "en-US",
                    {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    }
                )}
            </h3>
        </section>
    );
}