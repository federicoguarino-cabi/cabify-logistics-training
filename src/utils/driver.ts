const DRIVER_KEY = 'cl_logistics_driverId';

export function getDriverId(): string {
  const params = new URLSearchParams(window.location.search);
  const urlId = params.get('driverId');
  if (urlId) {
    localStorage.setItem(DRIVER_KEY, urlId);
    return urlId;
  }
  return localStorage.getItem(DRIVER_KEY) ?? 'anonymous';
}

export function saveProgress(driverId: string, stepId: string): void {
  const key = `cl_logistics_progress_${driverId}`;
  const data: Record<string, string> = JSON.parse(localStorage.getItem(key) ?? '{}');
  data.lastStep = stepId;
  data.updatedAt = new Date().toISOString();
  localStorage.setItem(key, JSON.stringify(data));
}
