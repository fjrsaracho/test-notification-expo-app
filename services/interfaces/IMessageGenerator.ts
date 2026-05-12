export interface IMessageGenerator {
  generate(): { title: string; body: string };
}
