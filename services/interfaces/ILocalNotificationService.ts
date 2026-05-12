export interface ILocalNotificationService {
  send(title: string, body: string): Promise<void>;
}
