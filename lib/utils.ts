import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const totalFrames = 150;

const availableImages = [
    "2025-08-21.webp",
    "2025-08-21 (1).webp",
    "2025-08-21 (2).webp",
    "2025-08-21 (3).webp",
    "2025-08-21 (4).webp",
    "2025-08-21 (5).webp",
    "2025-08-21 (6).webp",
    "2025-08-21 (7).webp",
    "2025-08-21 (8).webp",
    "2025-08-21 (9).webp",
];

export function getCurrentFrame(index: number): string {
    // TODO: Update this function to return the actual path of my image sequence later.

    // Logic to map index (0-150) to available images (0-9) for demo
    const imageIndex = Math.min(
        Math.floor((index / totalFrames) * availableImages.length),
        availableImages.length - 1
    );

    // Or simply cycle them if we want movement
    // const imageIndex = index % availableImages.length;

    return `/placeholder-sequence/${availableImages[imageIndex]}`;
}
