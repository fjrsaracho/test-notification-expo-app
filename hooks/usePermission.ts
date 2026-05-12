import { useCallback, useEffect, useState } from "react";
import { AppState, type AppStateStatus } from "react-native";

import type { IPermissionService } from "../services/interfaces/IPermissionService";

type UsePermissionResult = {
  hasPermission: boolean | null;
  isChecking: boolean;
  recheckPermission: () => Promise<void>;
  openSettings: () => void;
};

export function usePermission(
  permissionService: IPermissionService,
): UsePermissionResult {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState(true);

  const recheckPermission = useCallback(async () => {
    setIsChecking(true);
    try {
      const granted = await permissionService.isPermissionGranted();
      setHasPermission(granted);
    } finally {
      setIsChecking(false);
    }
  }, [permissionService]);

  useEffect(() => {
    const handleAppStateChange = (nextState: AppStateStatus) => {
      if (nextState === "active") {
        recheckPermission();
      }
    };

    const subscription = AppState.addEventListener(
      "change",
      handleAppStateChange,
    );
    recheckPermission();

    return () => subscription.remove();
  }, [recheckPermission]);

  const openSettings = useCallback(() => {
    permissionService.openPermissionSettings();
  }, [permissionService]);

  return { hasPermission, isChecking, recheckPermission, openSettings };
}
