import express from "express";
import path from "path";
import messageRoutes from "./routes/messageRoutes";
import cors from "cors";

const app = express();
const PORT = 3000;
app.use(cors());

app.use(express.json());

const UPLOADS_FOLDER = path.resolve(__dirname, "..", "uploads");
app.use("/uploads", express.static(UPLOADS_FOLDER));

app.use("/messages", messageRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Servidor backend rodando na porta ${PORT}`);
});
