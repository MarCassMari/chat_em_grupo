//Atualizar mensagens
import { Request, Response } from "express";

export const uploadFile = (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ error: "Nenhum arquivo enviado." });
  }

  // Monta a URL completa para que o frontend possa acessar o arquivo estático
  const fileUrl = `${req.protocol}://${req.get("host")}/uploads/${
    req.file.filename
  }`;

  // Retorna a URL para o frontend
  return res.status(200).json({ url: fileUrl });
};
