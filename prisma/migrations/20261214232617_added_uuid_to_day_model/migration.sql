/*
  Warnings:

  - The primary key for the `CategoryDay` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `dayDate` on the `CategoryDay` table. All the data in the column will be lost.
  - The primary key for the `Day` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `dayDate` on the `Task` table. All the data in the column will be lost.
  - Added the required column `dayId` to the `CategoryDay` table without a default value. This is not possible if the table is not empty.
  - The required column `id` was added to the `Day` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - Added the required column `dayId` to the `Task` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "CategoryDay" DROP CONSTRAINT "CategoryDay_dayDate_fkey";

-- DropForeignKey
ALTER TABLE "Task" DROP CONSTRAINT "Task_dayDate_fkey";

-- DropIndex
DROP INDEX "Day_date_key";

-- AlterTable
ALTER TABLE "CategoryDay" DROP CONSTRAINT "CategoryDay_pkey",
DROP COLUMN "dayDate",
ADD COLUMN     "dayId" TEXT NOT NULL,
ADD CONSTRAINT "CategoryDay_pkey" PRIMARY KEY ("categoryId", "dayId");

-- AlterTable
ALTER TABLE "Day" DROP CONSTRAINT "Day_pkey",
ADD COLUMN     "id" TEXT NOT NULL,
ALTER COLUMN "date" SET DATA TYPE TIMESTAMP(3),
ADD CONSTRAINT "Day_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "Task" DROP COLUMN "dayDate",
ADD COLUMN     "dayId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Task" ADD CONSTRAINT "Task_dayId_fkey" FOREIGN KEY ("dayId") REFERENCES "Day"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CategoryDay" ADD CONSTRAINT "CategoryDay_dayId_fkey" FOREIGN KEY ("dayId") REFERENCES "Day"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
