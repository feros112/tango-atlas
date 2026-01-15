const { PrismaClient } = require('@prisma/client');

// Using standard client for SQLite (no adapter needed)
const prisma = new PrismaClient({
    datasourceUrl: "file:./dev.db"
});

async function main() {
    console.log('Start seeding...');

    // 1. Seed Countries
    const countries = [
        { name: 'Argentina', iso2: 'AR', cities: ['Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza'] },
        { name: 'Uruguay', iso2: 'UY', cities: ['Montevideo'] },
        { name: 'United States', iso2: 'US', cities: ['New York', 'San Francisco', 'Los Angeles', 'Miami'] },
        { name: 'Germany', iso2: 'DE', cities: ['Berlin', 'Munich', 'Hamburg'] },
        { name: 'France', iso2: 'FR', cities: ['Paris', 'Lyon'] },
        { name: 'Italy', iso2: 'IT', cities: ['Rome', 'Milan', 'Florence'] },
        { name: 'Spain', iso2: 'ES', cities: ['Barcelona', 'Madrid'] },
        { name: 'Japan', iso2: 'JP', cities: ['Tokyo'] },
        { name: 'Turkey', iso2: 'TR', cities: ['Istanbul'] },
        { name: 'Netherlands', iso2: 'NL', cities: ['Amsterdam'] },
    ];

    for (const c of countries) {
        const country = await prisma.country.create({
            data: {
                name: c.name,
                iso2: c.iso2,
            },
        });

        console.log(`Created country: ${country.name}`);

        for (const cityName of c.cities) {
            await prisma.city.create({
                data: {
                    name: cityName,
                    countryId: country.id,
                    // Lat/Lng mocks for MVP, real usage would Geocode
                    lat: 0,
                    lng: 0,
                },
            });
            console.log(`  - Created city: ${cityName}`);
        }
    }

    const bcrypt = require('bcryptjs');

    // ... (inside main)
    // 2. Create an Admin User (for development)
    const adminEmail = "admin@tangoatlas.com";
    const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } });
    const hashedPassword = await bcrypt.hash("admin123", 10);

    // Upsert Admin to ensure latest data/password
    await prisma.user.upsert({
        where: { email: adminEmail },
        update: {
            password: hashedPassword,
            isActive: true,
            role: "ADMIN"
        },
        create: {
            name: "Super Admin",
            email: adminEmail,
            password: hashedPassword,
            role: "ADMIN",
            isActive: true,
            tangoProfile: {
                create: {
                    level: "PRO",
                    styles: "SALON,MILONGUERO",
                    bio: "System Administrator",
                    iAm: "BOTH",
                    lookingFor: "BOTH",
                    style: "MILONGUERO",
                }
            }
        }
    });
    console.log(`Upserted admin user: ${adminEmail}`);

    // Fetch necessary cities for matching tests
    const bsas = await prisma.city.findFirst({ where: { name: "Buenos Aires" } });
    const paris = await prisma.city.findFirst({ where: { name: "Paris" } });

    if (!bsas || !paris) {
        console.error("Cities not found, seeding might be incomplete");
    }

    // 3. Seed Mock Users for Matching
    const mockUsers = [
        { name: "Carlos Leader", email: "carlos@test.com", role: "LEADER", styles: "MILONGUERO,SALON", level: "ADVANCED" },
        { name: "Maria Follower", email: "maria@test.com", role: "FOLLOWER", styles: "SALON", level: "INTERMEDIATE" },
        { name: "Ana Beginner", email: "ana@test.com", role: "FOLLOWER", styles: "NUEVO", level: "BEGINNER" },
        { name: "Luis Pro", email: "luis@test.com", role: "BOTH", styles: "SALON,ESCENARIO,MILONGUERO", level: "PRO" },
        { name: "Sofia Switch", email: "sofia@test.com", role: "BOTH", styles: "MILONGUERO", level: "ADVANCED" },
    ];

    for (const u of mockUsers) {
        const pass = await bcrypt.hash("user123", 10);
        await prisma.user.upsert({
            where: { email: u.email },
            update: {},
            create: {
                name: u.name,
                email: u.email,
                password: pass,
                role: "USER",
                tangoProfile: {
                    create: {
                        iAm: u.role,
                        lookingFor: u.role === "LEADER" ? "FOLLOWER" : (u.role === "FOLLOWER" ? "LEADER" : "BOTH"),
                        level: u.level,
                        styles: u.styles,
                        style: u.styles.split(",")[0],
                        bio: "Generated mock user",
                        // Assign to Buenos Aires for Resident testing
                        cityId: bsas.id
                    }
                }
            }
        });
        console.log(`Seeded mock user: ${u.name}`);
    }






    // 5. Seed Trip Plan (Visitor) (Mission 5 Verification)
    const traveler = await prisma.user.findUnique({ where: { email: "luis@test.com" } });
    if (traveler && paris) {
        await prisma.tripPlan.create({
            data: {
                userId: traveler.id,
                cityId: paris.id,
                countryId: paris.countryId,
                startDate: new Date(new Date().setDate(new Date().getDate() - 2)), // Started 2 days ago
                endDate: new Date(new Date().setDate(new Date().getDate() + 5)),   // Ends in 5 days (Active now)
                isPublic: true
            }
        });
        console.log(`Seeded Trip: Luis visiting Paris (Active)`);
    }

    // 4. Seed Connections & Chat (Mission 4 Verification)
    const carlos = await prisma.user.findUnique({ where: { email: "carlos@test.com" } });
    const maria = await prisma.user.findUnique({ where: { email: "maria@test.com" } });

    if (carlos && maria) {
        // Create Request
        const connection = await prisma.connection.upsert({
            where: {
                requesterId_receiverId: { requesterId: carlos.id, receiverId: maria.id }
            },
            update: { status: "ACCEPTED" }, // Auto-accept for demo
            create: {
                requesterId: carlos.id,
                receiverId: maria.id,
                status: "ACCEPTED"
            }
        });
        console.log(`Seeded Connection: ${carlos.name} <-> ${maria.name}`);

        // Create Chat
        await prisma.message.create({
            data: {
                connectionId: connection.id,
                senderId: carlos.id,
                receiverId: maria.id, // Explicit receiverId required now
                body: "Hola Maria! Would you like to practice?",
                read: false
            }
        });
        console.log(`Seeded Message from Carlos to Maria`);
    }

    // 6. Seed Events & Moderation (Mission 6 Verification)
    const organizer = await prisma.user.findUnique({ where: { email: "maria@test.com" } });
    const admin = await prisma.user.findUnique({ where: { email: "admin@tangoatlas.com" } });

    if (organizer && bsas && admin) {
        // 1. Create Pending Event
        const event = await prisma.event.create({
            data: {
                title: "Gran Milonga de Prueba",
                type: "MILONGA",
                startsAt: new Date(new Date().setDate(new Date().getDate() + 7)), // Next week
                description: "Best milonga in town",
                cityId: bsas.id,
                createdBy: organizer.id,
                status: "PENDING_REVIEW"
            }
        });
        console.log(`Seeded Event (Pending): ${event.title}`);

        // 2. Admin Approves Event
        await prisma.event.update({
            where: { id: event.id },
            data: {
                status: "PUBLISHED",
                reviewedBy: admin.id,
                reviewedAt: new Date()
            }
        });
        console.log(`Seeded Event Approval: ${event.title} is now PUBLISHED`);
    }

    // 7. Seed Safety & Moderation (Mission 7 Verification)
    if (maria && carlos && admin) {
        // 1. Maria Reports Carlos
        const report = await prisma.report.create({
            data: {
                reporterId: maria.id,
                reportedUserId: carlos.id,
                reason: "Spam",
                details: "He keeps sending me unsolicited messages about crypto.",
                status: "PENDING_REVIEW"
            }
        });
        console.log(`Seeded Report: Maria reported Carlos for Spam`);

        // 2. Admin Resolves Report (RESOLVED)
        await prisma.report.update({
            where: { id: report.id },
            data: {
                status: "RESOLVED",
                reviewedBy: admin.id,
                reviewedAt: new Date()
            }
        });

        // 3. Admin Bans Carlos
        await prisma.user.update({
            where: { id: carlos.id },
            data: { isActive: false }
        });

        // 4. Create Audit Log
        await prisma.auditLog.create({
            data: {
                actorId: admin.id,
                action: "USER_BAN",
                entityType: "USER",
                entityId: carlos.id,
                metadata: JSON.stringify({ reason: "Reported for Spam" })
            }
        });
        console.log(`Seeded Moderation: Admin banned Carlos and resolved the report.`);
    }

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
