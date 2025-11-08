/*
  Warnings:

  - You are about to drop the column `repliesCount` on the `Vyakti` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Vyakti" DROP COLUMN "repliesCount",
ADD COLUMN     "upvotes" INTEGER NOT NULL DEFAULT 0;
