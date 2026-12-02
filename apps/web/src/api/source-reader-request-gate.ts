/**
 * Shared source-reader request epoch: changing a civil date, original Q11
 * heading or unmounting MUST make an old response permanently inadmissible.
 *
 * The AbortSignal alone may not stop a legacy proxy/cache/mock response, so
 * both identity and signal are checked. Never re-admit an old result.
 */
export class CongYeuCauTraNguon {
  private active: AbortController | null = null;

  moYeuCau(): AbortSignal {
    this.huyYeuCauCu();
    const controller = new AbortController();
    this.active = controller;
    return controller.signal;
  }

  conHieuLuc(signal: AbortSignal): boolean {
    return this.active?.signal === signal && !signal.aborted;
  }

  huyYeuCauCu(): void {
    this.active?.abort();
    this.active = null;
  }

  ketThuc(signal: AbortSignal): void {
    if (this.active?.signal === signal) this.active = null;
  }
}
