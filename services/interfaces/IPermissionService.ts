export interface IPermissionService {
  isPermissionGranted(): Promise<boolean>;
  openPermissionSettings(): void;
}
