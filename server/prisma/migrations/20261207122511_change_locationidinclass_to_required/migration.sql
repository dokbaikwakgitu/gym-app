/*
  Warnings:

  - Made the column `location_id` on table `class` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "class" DROP CONSTRAINT "class_location_id_fkey";

-- AlterTable
ALTER TABLE "class" ALTER COLUMN "location_id" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "class" ADD CONSTRAINT "class_location_id_fkey" FOREIGN KEY ("location_id") REFERENCES "location"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
