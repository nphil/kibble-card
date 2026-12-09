/** Wraps one `kibble/timeline/subscribe` WebSocket subscription: the integration pushes
 * `{changed: true}` on every timeline-affecting mutation (a new visit or meal, a label, a
 * retention sweep) so a card can refetch whatever it currently has open near-instantly instead
 * of polling. `TimelineFeed`, the review grid and the cats roster each own one instance.
 *
 * A `hass` with no `connection` (the dev harness, or a hand-rolled shim) simply never gets a
 * live signal -- callers still work from their own explicit refresh calls after every action,
 * just without the push.
 */

export interface SubscribeCapableHass {
  connection?: {
    subscribeMessage: <T>(callback: (message: T) => void, message: Record<string, unknown>) => Promise<() => Promise<void>>;
  };
}

export class LiveSignal {
  private _entryId: string | undefined;
  private _connection: SubscribeCapableHass["connection"] | undefined;
  private _unsubscribe: (() => Promise<void>) | null = null;
  private _subscribing = false;

  constructor(private readonly _onChanged: () => void) {}

  /** Call on every `willUpdate`; (re)subscribes when `entryId` or the HA WS connection changes. */
  sync(hass: SubscribeCapableHass | undefined, entryId: string | undefined): void {
    const conn = hass?.connection;
    if (entryId === this._entryId && conn === this._connection) return;
    this._entryId = entryId;
    this._connection = conn;
    void this._resubscribe(hass, entryId);
  }

  private async _resubscribe(hass: SubscribeCapableHass | undefined, entryId: string | undefined): Promise<void> {
    const previous = this._unsubscribe;
    this._unsubscribe = null;
    if (previous) await previous().catch(() => {});
    const conn = hass?.connection;
    if (!conn || !entryId || this._subscribing) return;
    this._subscribing = true;
    try {
      const unsubscribe = await conn.subscribeMessage<{ changed: boolean }>(
        () => {
          if (this._entryId === entryId && this._connection === conn) this._onChanged();
        },
        { type: "kibble/timeline/subscribe", entry_id: entryId },
      );
      this._subscribing = false;
      if (this._entryId !== entryId || this._connection !== conn) {
        void unsubscribe().catch(() => {});
        return;
      }
      this._unsubscribe = unsubscribe;
    } catch {
      // No live connection available right now -- reset so a subsequent connection update retries.
      this._subscribing = false;
      if (this._connection === conn) this._connection = undefined;
    }
  }

  dispose(): void {
    const unsubscribe = this._unsubscribe;
    this._unsubscribe = null;
    this._entryId = undefined;
    this._connection = undefined;
    if (unsubscribe) void unsubscribe().catch(() => {});
  }
}
