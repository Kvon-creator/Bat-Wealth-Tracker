import type { AssetInput } from "/workspaces/Bat-Wealth-Tracker/types/asset.ts";

const allowedTypes = [
    "Vehicle",
    "Technology",
    "Property",
    "Security System",
    "Other"
];

type ValidationResult =
    | {
          valid: true;
          asset: AssetInput;
      }
    | {
          valid: false;
          message: string;
      };

export function validateAsset(
    body: unknown
): ValidationResult {
    if (
        typeof body !== "object" ||
        body === null
    ) {
        return {
            valid: false,
            message: "Invalid request body"
        };
    }

    const data = body as Record<string, unknown>;

    const name =
        typeof data.name === "string"
            ? data.name.trim()
            : "";

    const type =
        typeof data.type === "string"
            ? data.type.trim()
            : "";

    const value = Number(data.value);

    if (name.length < 2 || name.length > 100) {
        return {
            valid: false,
            message:
                "Equipment name must be 2 to 100 characters"
        };
    }

    if (!allowedTypes.includes(type)) {
        return {
            valid: false,
            message: "Invalid equipment category"
        };
    }

    if (
        !Number.isFinite(value) ||
        value < 0 ||
        value > 1000000000000
    ) {
        return {
            valid: false,
            message: "Enter a valid equipment value"
        };
    }

    return {
        valid: true,
        asset: {
            name,
            type,
            value
        }
    };
}