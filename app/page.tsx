"use client";

import {
    useEffect,
    useState
} from "react";

import { useRouter } from "next/navigation";

import Header from "/workspaces/Bat-Wealth-Tracker/components/Header.tsx";
import AssetForm from "/workspaces/Bat-Wealth-Tracker/components/AssetForm.tsx";
import AssetList from "/workspaces/Bat-Wealth-Tracker/components/AssetList.tsx";
import LoadingSkeleton from "/workspaces/Bat-Wealth-Tracker/components/LoadingSkeleton.tsx";

import type { Asset } from "/workspaces/Bat-Wealth-Tracker/types/asset.ts";

type ErrorResponse = {
    message?: string;
};

export default function Home() {
    const router = useRouter();

    const [assets, setAssets] =
        useState<Asset[]>([]);

    const [
        selectedAsset,
        setSelectedAsset
    ] = useState<Asset | null>(null);

    const [error, setError] =
        useState("");

    const [isLoading, setIsLoading] =
        useState(true);

    async function loadAssets() {
        setIsLoading(true);

        try {
            const response = await fetch(
                "/api/assets",
                {
                    cache: "no-store"
                }
            );

            if (response.status === 401) {
                router.push("/login");
                router.refresh();
                return;
            }

            const data: unknown =
                await response.json();

            if (!response.ok) {
                const errorData =
                    data as ErrorResponse;

                setError(
                    errorData.message ||
                        "Unable to load assets"
                );

                return;
            }

            setAssets(data as Asset[]);
            setError("");
        } catch {
            setError(
                "Unable to connect to the server"
            );
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        loadAssets();
    }, []);

    function finishSaving() {
        setSelectedAsset(null);
        loadAssets();
    }

    async function deleteAsset(
        id: number
    ) {
        const confirmed = window.confirm(
            "Delete this equipment entry?"
        );

        if (!confirmed) {
            return;
        }

        setError("");

        try {
            const response = await fetch(
                "/api/assets/" + id,
                {
                    method: "DELETE"
                }
            );

            if (response.status === 401) {
                router.push("/login");
                router.refresh();
                return;
            }

            if (!response.ok) {
                const data =
                    (await response.json()) as
                        ErrorResponse;

                setError(
                    data.message ||
                        "Unable to delete equipment"
                );

                return;
            }

            if (
                selectedAsset?.id === id
            ) {
                setSelectedAsset(null);
            }

            await loadAssets();
        } catch {
            setError(
                "Unable to connect to the server"
            );
        }
    }

    async function logout() {
        try {
            await fetch("/api/logout", {
                method: "POST"
            });
        } finally {
            router.push("/login");
            router.refresh();
        }
    }

    return (
        <>
            <Header onLogout={logout} />

            <main>
                <AssetForm
                    selectedAsset={
                        selectedAsset
                    }
                    onSaved={finishSaving}
                    onCancelEdit={() => {
                        setSelectedAsset(
                            null
                        );
                    }}
                />

                {isLoading ? (
                    <LoadingSkeleton />
                ) : (
                    <AssetList
                        assets={assets}
                        onEdit={
                            setSelectedAsset
                        }
                        onDelete={
                            deleteAsset
                        }
                    />
                )}
            </main>

            {error && (
                <p
                    className="page-error"
                    role="alert"
                >
                    {error}
                </p>
            )}
        </>
    );
}