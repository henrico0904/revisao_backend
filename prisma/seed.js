import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

    await prisma.food.createMany({
        data: [
            { name: 'Lasanha', description: 'Massa tradicional Europeia', price: 17.90, category: 'Massa' },

            { name: 'Picanha', description: 'Pedação de carne mais valioso do bovino', price: 100.0, category: 'Carne', available: false },

            { name: 'Temaki Philadelfia', description: 'Cone de alga crocante recheada com salmão, creamchease (não é asiatico)', price: 20.0, category: 'Frutos do Mar' },

            { name: 'Strogonoff', description: 'Cubos de frango com cogumelos com molho', price: 30.0, category: 'Carne'},

            { name: 'Torta de Limão', description: 'Torta Doce sabor Limão', price: 12.50, category: 'Sobremesa'},

        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((f) => {
        console.error('❌ Erro no seed:', f);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
