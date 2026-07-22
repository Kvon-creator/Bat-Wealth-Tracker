"use client";

import {
    useEffect,
    useState,
    type FormEvent
} from "react";

import type { Asset } from "/workspaces/Bat-Wealth-Tracker/types/asset.ts";

type AssetFormProps = {
    selectedAsset: Asset | null;
    onSaved: () => void;
    onCancelEdit: () => void;
};

type ApiResponse = {
    message?: string;
};

export default function AssetForm({
    selectedAsset,
    onSaved,
    onCancelEdit
}: AssetFormProps) {
    const [name, setName] = useState("");
    const [type, setType] = useState("Vehicle");
    const [value, setValue] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] =
        useState(false);

    useEffect(() => {
        if (selectedAsset) {
            setName(selectedAsset.name);
            setType(selectedAsset.type);
            setValue(String(selectedAsset.value));
            setMessage("");
        } else {
            clearForm();
        }
    }, [selectedAsset]);

    function clearForm() {
        setName("");
        setType("Vehicle");
        setValue("");
    }

    async function saveAsset(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        setMessage("");
        setIsSubmitting(true);

        const asset = {
            name,
            type,
            value: Number(value)
        };

        const url = selectedAsset
            ? `/api/assets/${selectedAsset.id}`
            : "/api/assets";

        const method = selectedAsset
            ? "PUT"
            : "POST";

        try {
            const response = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(asset)
            });

            const data =
                (await response.json()) as ApiResponse;

            if (!response.ok) {
                setMessage(
                    data.message ||
                        "Unable to save equipment"
                );

                return;
            }

            clearForm();

            setMessage(
                selectedAsset
                    ? "Equipment updated"
                    : "Equipment saved"
            );

            onSaved();
        } catch {
            setMessage(
                "Unable to connect to the server"
            );
        } finally {
            setIsSubmitting(false);
        }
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
                <label htmlFor="name">
                    Equipment Name
                </label>

                <input
                    type="text"
                    id="name"
                    value={name}
                    minLength={2}
                    maxLength={100}
                    onChange={(event) => {
                        setName(event.target.value);
                    }}
                    required
                />

                <label htmlFor="type">
                    Category
                </label>

                <select
                    id="type"
                    value={type}
                    onChange={(event) => {
                        setType(event.target.value);
                    }}
                >
                    <option value="Vehicle">
                        Vehicle
                    </option>

                    <option value="Technology">
                        Technology
                    </option>

                    <option value="Property">
                        Property
                    </option>

                    <option value="Security System">
                        Security System
                    </option>

                    <option value="Other">
                        Other
                    </option>
                </select>

                <label htmlFor="value">
                    Estimated Value ($)
                </label>

                <input
                    type="number"
                    id="value"
                    min="0"
                    max="1000000000000"
                    step="0.01"
                    value={value}
                    onChange={(event) => {
                        setValue(event.target.value);
                    }}
                    required
                />

                <button
                    type="submit"
                    disabled={isSubmitting}
                >
                    {isSubmitting
                        ? "Saving..."
                        : selectedAsset
                          ? "Update Equipment"
                          : "Save Equipment"}
                </button>

                {selectedAsset && (
                    <button
                        type="button"
                        className="cancel-button"
                        onClick={cancelEdit}
                        disabled={isSubmitting}
                    >
                        Cancel Edit
                    </button>
                )}

                {message && (
                    <p
                        className="message"
                        role="status"
                    >
                        {message}
                    </p>
                )}
            </form>
        </section>
    );
}