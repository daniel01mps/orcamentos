import { Router, Request, Response } from "express";
import { prisma } from "../db.js";
import { QuoteInput } from "../schemas.js";
import { calcQuote } from "../calc/quoteCalc.js";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const r = Router();

// Listar todos os orçamentos
r.get("/", async (_req: Request, res: Response) => {
  const quotes = await prisma.quote.findMany({
    include: { client: true, items: true },
  });
  res.json(quotes);
});

// Buscar orçamento específico
r.get("/:id", async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const quote = await prisma.quote.findUnique({
    where: { id },
    include: { client: true, items: true },
  });
  if (!quote) return res.status(404).json({ error: "Orçamento não encontrado" });
  res.json(quote);
});

// Criar orçamento definitivo
r.post("/", async (req: Request, res: Response) => {
  const parsed = QuoteInput.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.format());

  const input = parsed.data;
  const company = await prisma.companySetting.findUnique({ where: { id: 1 } });
  if (!company) return res.status(400).json({ error: "Configuração da empresa não encontrada" });

  const nextNumber = company.nextQuoteNumber;

  const quote = await prisma.quote.create({
    data: {
      number: nextNumber,
      clientId: input.clientId,
      validityDays: input.validityDays,
      headerDiscountValue: input.headerDiscountValue,
      items: {
        create: input.items.map(i => ({
          description: i.description,
          quantity: Number(i.quantity),
          unitPrice: i.unitPrice,
          discountValue: i.discountValue ?? 0,
        })),
      },
    },
    include: { client: true, items: true },
  });

  await prisma.companySetting.update({
    where: { id: 1 },
    data: { nextQuoteNumber: { increment: 1 } },
  });

  res.status(201).json(quote);
});

// Atualizar orçamento
r.put("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const parsed = QuoteInput.safeParse(req.body);
    if (!parsed.success) return res.status(400).json(parsed.error.format());

    const input = parsed.data;

    // Apaga itens antigos
    await prisma.quoteItem.deleteMany({ where: { quoteId: id } });

    // Atualiza orçamento + recria itens
    const updated = await prisma.quote.update({
      where: { id },
      data: {
        validityDays: input.validityDays,
        headerDiscountValue: input.headerDiscountValue,
        items: {
          create: input.items.map(i => ({
            description: i.description,
            quantity: i.quantity,
            unitPrice: i.unitPrice,
            discountValue: i.discountValue ?? 0
          }))
        }
      },
      include: { client: true, items: true }
    });

    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Erro ao atualizar orçamento", details: err });
  }
});


export default r;
