import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.companySetting.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: "Renovar Climatização LTDA",
      cnpj: "",
      address: "Fortaleza/CE",
      phone: "85 992938166",
      email: "renovarfortaleza@gmail.com",
      defaultValidityDays: 7,
      currency: "BRL",
      numberPadding: 3,
      nextQuoteNumber: 1
    }
  });

  await prisma.item.createMany({
    data: [
      { code: "TUB-3/8-1/4", description: "Tubulação 3/8 + 1/4 (por metro)", unit: "m", defaultPrice: 130, type: "MATERIAL" },
      { code: "FITA-PVC", description: "Fita PVC", unit: "un", defaultPrice: 12, type: "MATERIAL" },
      { code: "ESPONJOSO", description: "Esponjoso", unit: "un", defaultPrice: 6.65, type: "MATERIAL" },
      { code: "GAS", description: "Gás", unit: "un", defaultPrice: 100, type: "MATERIAL" },
      { code: "HIG-SERV", description: "Higienização com retirada", unit: "serv", defaultPrice: 250, type: "SERVICE" },
      { code: "TROCA-TUB", description: "Troca de tubulação", unit: "serv", defaultPrice: 200, type: "SERVICE" }
    ],
    skipDuplicates: true
  });

  await prisma.client.create({
    data: {
      name: "GTA",
      cpfCnpj: "1"
    }
  });
}

main().then(() => prisma.$disconnect());