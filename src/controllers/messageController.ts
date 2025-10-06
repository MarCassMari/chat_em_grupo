import { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { Message } from "../interfaces/Message";
import { messages } from "../data/messages";

//Listar mensagens e lógica de manipulação de array de dados
export const postMessage = (req: Request, res: Response) => {
  const { content, sender, type, timestamp } = req.body;

  if (!content || !sender || !type) {
    return res.status(400).send({ error: "Campos obrigatórios ausentes." });
  }

  const newMessage: Message = {
    id: uuidv4(),
    content,
    sender,
    type: type as "text" | "image" | "video",
    timestamp: timestamp ? new Date(timestamp) : new Date(),
  };

  messages.push(newMessage);

  return res.status(201).json(newMessage);
};

export const getMessages = (req: Request, res: Response) => {
  const sortedMessages = [...messages].sort(
    (a, b) => a.timestamp.getTime() - b.timestamp.getTime()
  );

  return res.status(200).json(sortedMessages);
};
