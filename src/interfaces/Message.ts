// Payload obrigatório para criar uma nova mensagem

export interface Message {
  id: string;
  content: string;
  sender: string;
  type: "text" | "image" | "video";
  timestamp: Date;
}
