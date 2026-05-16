const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:4000/api";

/**
 * Token
 */
export function getToken() {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage.getItem(
    "instadm_token"
  );
}

export function setToken(
  token: string
) {
  window.localStorage.setItem(
    "instadm_token",
    token
  );
}

export function clearToken() {
  window.localStorage.removeItem(
    "instadm_token"
  );
}

/**
 * Safe JSON parser
 */
async function parseResponse(
  response: Response
) {
  const text =
    await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

/**
 * Base API
 */
export async function api<T>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const token = getToken();

  /**
   * Abort timeout
   */
  const controller =
    new AbortController();

  const timeout = setTimeout(
    () => controller.abort(),
    30000
  );

  try {
    const response = await fetch(
      `${API_URL}${path}`,
      {
        ...init,

        credentials: "include",

        signal: controller.signal,

        headers: {
          ...(init.body instanceof FormData
            ? {}
            : {
                "Content-Type":
                  "application/json"
              }),

          ...(token
            ? {
                Authorization:
                  `Bearer ${token}`
              }
            : {}),

          ...init.headers
        }
      }
    );

    /**
     * Unauthorized
     */
    if (response.status === 401) {
      clearToken();

      if (
        typeof window !== "undefined"
      ) {
        window.location.href =
          "/auth/login";
      }

      throw new Error(
        "Unauthorized"
      );
    }

    /**
     * Parse body safely
     */
    const body =
      await parseResponse(response);

    /**
     * Error handling
     */
    if (!response.ok) {
      throw new Error(
        typeof body === "object" &&
          body &&
          "error" in body
          ? String(body.error)
          : "Request failed"
      );
    }

    /**
     * Empty response
     */
    if (
      response.status === 204 ||
      body === null
    ) {
      return undefined as T;
    }

    return body as T;
  } catch (error) {
    /**
     * Timeout handling
     */
    if (
      error instanceof DOMException &&
      error.name === "AbortError"
    ) {
      throw new Error(
        "Request timeout"
      );
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Workflow APIs
 */
export async function getCampaigns() {
  return api("/campaigns");
}

export async function getInstagramAccounts() {
  return api("/meta/accounts");
}

export async function getInstagramMedia(
  accountId: string
) {
  return api(
    `/meta/accounts/${accountId}/media`
  );
}

export async function syncInstagramMedia(
  accountId: string
) {
  return api(
    `/meta/accounts/${accountId}/media/sync`,
    {
      method: "POST"
    }
  );
}

/**
 * Workflow APIs
 */
export async function saveWorkflow(
  campaignId: string,
  nodes: unknown[]
) {
  return api(
    `/campaigns/${campaignId}/workflow`,
    {
      method: "POST",

      body: JSON.stringify({
        nodes
      })
    }
  );
}

export async function getWorkflow(
  campaignId: string
) {
  return api(
    `/campaigns/${campaignId}/workflow`
  );
}

export { API_URL };