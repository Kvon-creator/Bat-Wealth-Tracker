export default function AssetList({
    assets,
    onEdit,
    onDelete
}) {
    let total = 0;

    for (let i = 0; i < assets.length; i++) {
        total += Number(assets[i].value);
    }

    return (
        <section className="asset-section">
            <h2>Equipment Inventory</h2>

            {assets.length === 0 ? (
                <p>No equipment has been recorded.</p>
            ) : (
                <ul>
                    {assets.map(function (asset) {
                        return (
                            <li key={asset.id}>
                                <span>
                                    {asset.name}
                                    {" | "}
                                    {asset.type}
                                    {" | $"}
                                    {Number(
                                        asset.value
                                    ).toLocaleString()}
                                </span>

                                <div className="asset-buttons">
                                    <button
                                        type="button"
                                        onClick={function () {
                                            onEdit(asset);
                                        }}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className="delete-button"
                                        onClick={function () {
                                            onDelete(asset.id);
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
                {total.toLocaleString()}
            </h3>
        </section>
    );
}