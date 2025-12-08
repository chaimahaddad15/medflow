-- AlterTable
ALTER TABLE "users" ADD COLUMN     "added_by" TEXT,
ADD COLUMN     "tenant_id" TEXT;

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_added_by_fkey" FOREIGN KEY ("added_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
