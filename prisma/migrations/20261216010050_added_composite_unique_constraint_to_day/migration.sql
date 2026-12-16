/*
  Warnings:

  - A unique constraint covering the columns `[date,userId]` on the table `Day` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Day_date_userId_key" ON "Day"("date", "userId");
