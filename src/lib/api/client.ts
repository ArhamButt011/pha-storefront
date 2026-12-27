import axios from "axios";

// The only tenant signal: a missing slug must fail loudly. See MIGRATION.md.
const tenantSlug = import.meta.env.VITE_TENANT_SLUG;
if (!tenantSlug) {
  throw new Error(
    "VITE_TENANT_SLUG is not set. Every guest request requires X-Tenant-Slug " +
      "(see server/src/middlewares/tenant.js in pha-dashboard) — there is no " +
      "Host-based fallback, so this is a required per-tenant build arg, not optional.",
  );
}

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:7000/api/v1",
  headers: {
    "Content-Type": "application/json",
    "X-Tenant-Slug": tenantSlug,
  },
  timeout: 15_000,
});

// One store per deployment, so its slug is fixed at build time.
apiClient.interceptors.request.use((config) => {
  const tenantSlug = import.meta.env.VITE_TENANT_SLUG;
  if (tenantSlug) config.headers["X-Tenant-Slug"] = tenantSlug;
  return config;
});

export class ApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

apiClient.interceptors.response.use(
  (res) => res,
  (err) => {
    const message: string =
      err.response?.data?.message ?? err.message ?? "Something went wrong";
    return Promise.reject(new ApiError(message, err.response?.status));
  },
);