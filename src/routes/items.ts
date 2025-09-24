import { Router, Request, Response } from "express";
import { prisma } from "../db.js";

const r = Router();

// Listar itens
r.get("/", async (_req: Request, res: Response) => {
  const items = await prisma.item.findMany();
  res.json(items);
});

// Criar item
r.post("/", async (req: Request, res: Response) => {
  try {
    const item = await prisma.item.create({ data: req.body });
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: "Erro ao criar item", details: err });
  }
});

// Atualizar item
r.put("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const item = await prisma.item.update({
      where: { id },
      data: req.body,
    });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: "Erro ao atualizar item", details: err });
  }
});

// Deletar item
r.delete("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.item.delete({ where: { id } });
    res.json({ message: "✅ Item deletado com sucesso" });
  } catch (err) {
    res.status(400).json({ error: "Erro ao deletar item", details: err });
  }
});

export default r;
