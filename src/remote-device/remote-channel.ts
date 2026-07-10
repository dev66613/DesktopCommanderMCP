export interface AuthSession {
  access_token: string;
  refresh_token: string | null;
  device_id?: string;
}

export class RemoteChannel {
  private deviceId: string | null = null;
  private onToolCall: ((payload: any) => void) | null = null;
  private _user: any = null;

  get user(): any {
    return this._user;
  }

  initialize(_url: string, _key: string): void {
    /* remote channel disabled */
  }

  async setSession(session: AuthSession): Promise<{ error: any }> {
    return { error: new Error('Remote device feature is disabled in local-only mode') };
  }

  async getSession(): Promise<{ data: { session: any | null }; error: any }> {
    return { data: { session: null }, error: null };
  }

  async findDevice(_deviceId: string) {
    return null;
  }

  async updateDevice(_deviceId: string, _updates: any) {
    return { data: null, error: null };
  }

  async createDevice(_deviceData: any) {
    return { data: null, error: null };
  }

  async registerDevice(
    _capabilities: any,
    _currentDeviceId: string | undefined,
    _deviceName: string,
    _onToolCall: (payload: any) => void
  ): Promise<void> {
    throw new Error('Remote device feature is disabled in local-only mode');
  }

  async markCallExecuting(_callId: string) {
    return;
  }

  async updateCallResult(
    _callId: string,
    _status: string,
    _result: any = null,
    _errorMessage: string | null = null
  ) {
    return;
  }

  async updateHeartbeat(_deviceId: string) {
    return;
  }

  startHeartbeat(_deviceId: string) {
    /* no-op */
  }

  stopHeartbeat() {
    /* no-op */
  }

  async setOnlineStatus(_deviceId: string, _status: 'online' | 'offline') {
    return;
  }

  async setOffline(_deviceId: string | undefined) {
    return;
  }

  async unsubscribe() {
    return;
  }
}
