-- AlterTable
ALTER TABLE "services" ADD COLUMN     "image" TEXT;

-- CreateIndex
CREATE INDEX "services_categoryId_idx" ON "services"("categoryId");

-- CreateIndex
CREATE INDEX "services_technicianId_idx" ON "services"("technicianId");

-- CreateIndex
CREATE INDEX "services_price_idx" ON "services"("price");
