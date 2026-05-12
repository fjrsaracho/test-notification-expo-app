export interface NotificationPayload {
  id: string;
  packageName: string;
  postTime: number;
  title: string | null;
  text: string | null;
  subText: string | null;
  bigText: string | null;
  ongoing: boolean;
  groupKey: string;
  notificationId: number;
}
