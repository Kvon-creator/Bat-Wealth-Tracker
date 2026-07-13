"use client";

import { useEffect, useState } from "react";

import Header from "@/components/Header";
import AssetForm from "@/components/AssetForm";
import AssetList from "@/components/AssetList";

export default function Home() {
    const [assets, setAssets] = useState([]);
    const [selectedAsset, setSelectedAsset] = useState(null);
    const [error, setError] = useState("");

    async function loadAssets() {
        try {
            const response = await fetch("/api/assets", {
                cache: "no-store"
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Unable to load assets");
                return;
            }

            setAssets(data);
            setError("");
        } catch (error) {
            console.log(error);
            setError("Unable to connect to the server");
        }
    }

    useEffect(function () {
        loadAssets();
    }, []);

    function finishSaving() {
        setSelectedAsset(null);
        loadAssets();
    }

    async function deleteAsset(id) {
        const confirmed = window.confirm(
            "Delete this equipment entry?"
        );

        if (!confirmed) {
            return;
        }

        const response = await fetch("/api/assets/" + id, {
            method: "DELETE"
        });

        if (response.ok) {
            if (selectedAsset?.id === id) {
                setSelectedAsset(null);
            }

            loadAssets();
        }
    }

    return (
        <>
            <Header />

            <main>
                <AssetForm
                    selectedAsset={selectedAsset}
                    onSaved={finishSaving}
                    onCancelEdit={function () {
                        setSelectedAsset(null);
                    }}
                />

                <AssetList
                    assets={assets}
                    onEdit={setSelectedAsset}
                    onDelete={deleteAsset}
                />
            </main>

            {error && (
                <p className="page-error">{error}</p>
            )}
        </>
    );
}