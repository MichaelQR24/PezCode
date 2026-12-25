export const VOLUME_TRANSFER_STORAGE_KEY = 'pezcode:estimated-water-liters';

export interface TransferredVolume {
  liters: number;
  kind: 'estimado' | 'bruto';
}

export function saveTransferredVolume(liters: number, kind: 'estimado' | 'bruto' = 'estimado'): void {
  if (typeof window === 'undefined' || !Number.isFinite(liters) || liters <= 0) return;
  try {
    const payload: TransferredVolume = {
      liters: Number(liters.toFixed(1)),
      kind,
    };
    window.sessionStorage.setItem(VOLUME_TRANSFER_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // sessionStorage puede no estar disponible en navegación restringida
  }
}

export function readTransferredVolume(): TransferredVolume | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(VOLUME_TRANSFER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<TransferredVolume>;
    if (
      typeof parsed.liters === 'number' &&
      Number.isFinite(parsed.liters) &&
      parsed.liters > 0 &&
      (parsed.kind === 'estimado' || parsed.kind === 'bruto')
    ) {
      return { liters: parsed.liters, kind: parsed.kind };
    }
    return null;
  } catch {
    return null;
  }
}

export function clearTransferredVolume(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(VOLUME_TRANSFER_STORAGE_KEY);
  } catch {
    // noop
  }
}

export function buildPecesVolumeHref(estimatedWaterLiters: number): string {
  const formatted = Number.isFinite(estimatedWaterLiters) && estimatedWaterLiters > 0
    ? estimatedWaterLiters.toFixed(1)
    : '';
  return formatted ? `/peces?litros=${formatted}&origen=estimado` : '/peces';
}
