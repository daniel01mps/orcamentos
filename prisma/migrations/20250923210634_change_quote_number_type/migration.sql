/*
  Warnings:

  - You are about to drop the column `issueDate` on the `Quote` table. All the data in the column will be lost.
  - You are about to drop the column `notes` on the `Quote` table. All the data in the column will be lost.
  - You are about to drop the column `subtotal` on the `Quote` table. All the data in the column will be lost.
  - You are about to drop the column `total` on the `Quote` table. All the data in the column will be lost.
  - You are about to drop the column `totalDiscount` on the `Quote` table. All the data in the column will be lost.
  - You are about to alter the column `number` on the `Quote` table. The data in that column could be lost. The data in that column will be cast from `String` to `Int`.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Quote" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "number" INTEGER NOT NULL,
    "clientId" INTEGER NOT NULL,
    "validityDays" INTEGER NOT NULL,
    "headerDiscountValue" DECIMAL NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Quote_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Quote" ("clientId", "createdAt", "headerDiscountValue", "id", "number", "status", "updatedAt", "validityDays") SELECT "clientId", "createdAt", "headerDiscountValue", "id", "number", "status", "updatedAt", "validityDays" FROM "Quote";
DROP TABLE "Quote";
ALTER TABLE "new_Quote" RENAME TO "Quote";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
