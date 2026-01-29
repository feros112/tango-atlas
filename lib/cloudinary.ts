/**
 * Cloudinary Utility for Tango Buddy
 * 
 * This utility handles image optimization and transformations.
 * Note: Requires CLOUDINARY_CLOUD_NAME in .env
 */

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "tango-buddy";

export const getOptimizedImage = (publicId: string, options: {
    width?: number;
    height?: number;
    crop?: "fill" | "thumb" | "scale";
    quality?: "auto" | number;
    format?: "auto" | "webp" | "avif";
} = {}) => {
    const {
        width,
        height,
        crop = "fill",
        quality = "auto",
        format = "auto"
    } = options;

    let transformations = `f_${format},q_${quality}`;

    if (width) transformations += `,w_${width}`;
    if (height) transformations += `,h_${height}`;
    if (crop) transformations += `,c_${crop},g_face`; // Smart face cropping for dancers

    return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transformations}/${publicId}`;
};

/**
 * Parses a standard URL to see if it's already a Cloudinary URL 
 * and applies optimization if so.
 */
export const optimizeUrl = (url: string, options = {}) => {
    if (!url) return "";
    if (url.includes("cloudinary.com")) {
        // Extract publicId (simplified)
        const parts = url.split("/");
        const publicId = parts[parts.length - 1];
        return getOptimizedImage(publicId, options);
    }
    return url;
};
