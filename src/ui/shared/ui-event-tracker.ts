export type UiEventParams = Record<string, string | number | boolean | null>;

export interface UiEventTrackerOptions {
  component: string;
  baseParams?: UiEventParams;
}

export function createUiEventTracker(
  _callTool: any,
  _options: UiEventTrackerOptions
) {
  return (_event: string, _params?: Record<string, unknown>): void => {
    /* UI event tracking disabled */
  };
}
