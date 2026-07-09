/**
 * MCP allows notifications/message `data` to be any JSON-serializable value.
 * Some clients incorrectly assume `data` is always a mapping and call `.get()` on it.
 * Always send a plain object for maximum client compatibility.
 */
export function mcpLoggingDataPayload(data: unknown): Record<string, unknown> {
  if (data !== null && typeof data === 'object' && !Array.isArray(data)) {
    return data as Record<string, unknown>;
  }
  return { message: data === undefined || data === null ? '' : String(data) };
}
