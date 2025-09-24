export const API_URL =
  import.meta.env.MODE === "development"
    ? "http://localhost:3000/api/auth"
    : "/api/auth";

export const BASE_URL =
  import.meta.env.MODE === "development" ? "http://localhost:3000/api" : "/api";

export const PRODUCT_URL = `${BASE_URL}/products`;
export const UPLOAD_URL = `${BASE_URL}/upload`;
export const CATEGORY_URL = `${BASE_URL}/categories`;
