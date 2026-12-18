/**
 * Shared by the client hook and the server layout's pre-paint script.
 * Kept out of the "use client" hook module: a server component importing a value
 * from a client module receives a client reference, not the string.
 */
export const SITE_SCALE_STORAGE_KEY = "site-scale";
