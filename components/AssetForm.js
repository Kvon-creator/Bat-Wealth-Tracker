"use client";

import { useEffect, useState } from "react";

export default function AssetForm({
    selectedAsset,
    onSaved,
    onCancelEdit
}) {
    const [name, setName] = useState("");
    const [type, setType] = useState("Vehicle");
    const [value, setValue] = useState("");
    const [message, setMessage] = useState("");

    useEffect(function () {
        if (selectedAsset) {
            setName(selectedAsset.name);
            setType(selectedAsset.type);
            setValue(String(selectedAsset.value));
        } else {
            clearForm();
        }
    }, [selectedAsset]);

    function clearForm() {
        setName("");
        setType("Vehicle");
        setValue("");
    }

    async function saveAsset(event) {
        event.preventDefault();

        setMessage("");

        const asset = {
            name: name,
            type: type,
            value: Number(value)
        };

        let url = "/api/assets";
        let method = "POST";

        if (selectedAsset) {
            url = "/api/assets/" + selectedAsset.id;
            method = "PUT";
        }

        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(asset)
        });

        const data = await response.json();

        if (!response.ok) {
            setMessage(data.message || "Unable to save equipment");
            return;
        }

        clearForm();
        setMessage(
            selectedAsset
                ? "Equipment updated"
                : "Equipment saved"
        );

        onSaved();
    }

    function cancelEdit() {
        clearForm();
        setMessage("");
        onCancelEdit();
    }

    return (
        <section className="form-section">
            <h2>
                {selectedAsset
                    ? "Edit Equipment"
                    : "Add Equipment"}
            </h2>

            <form onSubmit={saveAsset}>
                <label htmlFor="name">Equipment Name</label>

                <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={function (event) {
                        setName(event.target.value);
                    }}
                    required
                />

                <label htmlFor="type">Category</label>

                <select
                    id="type"
                    value={type}
                    onChange={function (event) {
                        setType(event.target.value);
                    }}
                >
                    <option>Vehicle</option>
                    <option>Technology</option>
                    <option>Property</option>
                    <option>Security System</option>
                    <option>Other</option>
                </select>

                <label htmlFor="value">
                    Estimated Value ($)
                </label>

                <input
                    type="number"
                    id="value"
                    min="0"
                    step="0.01"
                    value={value}
                    onChange={function (event) {
                        setValue(event.target.value);
                    }}
                    required
                />

                <button type="submit">
                    {selectedAsset
                        ? "Update Equipment"
                        : "Save Equipment"}
                </button>

                {selectedAsset && (
                    <button
                        type="button"
                        className="cancel-button"
                        onClick={cancelEdit}
                    >
                        Cancel Edit
                    </button>
                )}

                {message && (
                    <p className="message">{message}</p>
                )}
            </form>
        </section>
    );
}