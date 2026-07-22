export type Asset = {
    id: number;
    name: string;
    type: string;
    value: number;
    createdAt: string;
};

export type AssetInput = {
    name: string;
    type: string;
    value: number;
};