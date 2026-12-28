import type { Vehicle } from "@/constants/mockData";

// Bakım ve muayene sınırları tek yerde durur, bütün ekranlar buradan sayar.
const MAINTENANCE_SOON_KM = 8000;
const MAINTENANCE_DUE_KM = 9000;
const INSPECTION_WINDOW_DAYS = 30;

const kmSinceMaintenance = (v: Vehicle) => v.currentKm - v.lastMaintenanceKm;

export const isMaintenanceDue = (v: Vehicle) =>
  kmSinceMaintenance(v) >= MAINTENANCE_DUE_KM;

/** Bakımı gelen araçlar da dahil. */
export const isMaintenanceSoon = (v: Vehicle) =>
  kmSinceMaintenance(v) >= MAINTENANCE_SOON_KM;

export const isInspectionSoon = (v: Vehicle) => {
  const days = Math.ceil(
    (new Date(v.inspectionDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );
  return days >= 0 && days <= INSPECTION_WINDOW_DAYS;
};

/** Aracın verilen kilometreye ulaştığı gün; alındığından beri eşit hızla yol yaptığı varsayılır. */
export const dateAtKm = (v: Vehicle, km: number) => {
  const DAY = 1000 * 60 * 60 * 24;
  const purchased = new Date(v.purchaseDate).getTime();
  const daysOwned = Math.floor((Date.now() - purchased) / DAY);
  return new Date(purchased + Math.floor((km / v.currentKm) * daysOwned) * DAY);
};
