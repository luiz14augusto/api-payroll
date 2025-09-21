"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function main() {
    const password = await bcryptjs_1.default.hash('admin123', 10);
    const org = await prisma.organization.upsert({
        where: { id: 'seed-org' },
        update: {},
        create: { id: 'seed-org', name: 'S/A Corp' },
    });
    const user = await prisma.user.upsert({
        where: { email: 'admin@acme.com' },
        update: {},
        create: { email: 'admin@acme.com', name: 'Admin User', password },
    });
    await prisma.membership.upsert({
        where: { userId_orgId: { userId: user.id, orgId: org.id } },
        update: {},
        create: { userId: user.id, orgId: org.id, role: client_1.Role.ADMIN },
    });
    await prisma.employee.createMany({
        data: [
            { orgId: org.id, fullName: 'Employee 1', basePay: 6000, currency: 'USD' },
            { orgId: org.id, fullName: 'Employee 2', basePay: 5500, currency: 'USD' },
        ],
    });
    console.log('Seed completed:', { org: org.name, user: user.email });
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => prisma.$disconnect());
