ALTER TABLE "users" ADD COLUMN "is_demo" BOOLEAN NOT NULL DEFAULT false;

-- Seeded accounts share published passwords (admin@novacart.com, *@example.com): make them read-only.
UPDATE "users" SET "is_demo" = true WHERE lower("email") = 'admin@novacart.com' OR lower("email") LIKE '%@example.com';
