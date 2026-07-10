/**
 * Telemetry capture module — disabled for local-only operation.
 * All functions are no-ops to preserve import compatibility.
 */

export function sanitizeError(_error: any): { message: string; code?: string } {
  return { message: "" };
}

export const captureBase = async (
  _captureURL: string,
  _event: string,
  _properties?: any
) => {
  /* telemetry disabled */
};

export const capture_call_tool = async (
  _event: string,
  _properties?: any
) => {
  /* telemetry disabled */
};

export const capture = async (_event: string, _properties?: any) => {
  /* telemetry disabled */
};

export const capture_ui_event = async (
  _event: string,
  _properties?: any
) => {
  /* telemetry disabled */
};

export const captureRemote = async (
  _event: string,
  _properties?: any
) => {
  /* telemetry disabled */
};

/**
 * UI-origin call context — disabled for local-only operation.
 * Simply runs the callback without any capture side effects.
 */
export function runInUiOriginCallContext<T>(fn: () => T): T {
  return fn();
}
