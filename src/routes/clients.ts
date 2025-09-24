import { Router, Request, Response } from "express";
import { prisma } from "../db.js";

const r = Router();

// Listar clientes
r.get("/", async (_req: Request, res: Response) => {
  const clients = await prisma.client.findMany();
  res.json(clients);
});

// Criar cliente
r.post("/", async (req: Request, res: Response) => {
  try {
    const client = await prisma.client.create({ data: req.body });
    res.status(201).json(client);
  } catch (err) {
    res.status(400).json({ error: "Erro ao criar cliente", details: err });
  }
});

// Atualizar cliente
r.put("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const client = await prisma.client.update({
      where: { id },
      data: req.body,
    });
    res.json(client);
  } catch (err) {
    res.status(400).json({ error: "Erro ao atualizar cliente", details: err });
  }
});

// DELETE cliente
r.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  try {
    await prisma.client.delete({
      where: { id }
    });
    res.json({ message: "Cliente deletado com sucesso!" });
  } catch (err) {
    res.status(400).json({ error: "Erro ao deletar cliente", details: err });
  }
});


export default r;
