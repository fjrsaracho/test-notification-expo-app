import type { NotificationListenerModuleType } from "../modules/notification-listener/NotificationListenerModule.types";
import type { IPermissionService } from "./interfaces/IPermissionService";

export class PermissionService implements IPermissionService {
  constructor(private readonly nativeModule: NotificationListenerModuleType) {}

  async isPermissionGranted(): Promise<boolean> {
    return this.nativeModule.isPermissionGranted();
  }

  openPermissionSettings(): void {
    this.nativeModule.openPermissionSettings();
  }
}
