const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function makeAdmin() {
    try {
        // Allow passing email as argument: node scripts/make-admin.js user@example.com
        const targetEmail = process.argv[2]

        let user
        if (targetEmail) {
            console.log(`🔍 Looking for user with email: ${targetEmail}...`)
            user = await prisma.user.findUnique({
                where: { email: targetEmail }
            })
        } else {
            console.log('🔍 No email provided, looking for the first registered user...')
            user = await prisma.user.findFirst({
                orderBy: { createdAt: 'asc' }
            })
        }

        if (!user) {
            if (targetEmail) {
                console.log(`❌ User with email "${targetEmail}" not found.`)
            } else {
                console.log('❌ No users found in database.')
                console.log('Please register at http://localhost:3000/register first.')
            }
            return
        }

        // Update user to ADMIN
        const updatedUser = await prisma.user.update({
            where: { id: user.id },
            data: { role: 'ADMIN' }
        })

        console.log('✅ User updated to ADMIN successfully!')
        console.log('')
        console.log('User Details:')
        console.log('  Name:', updatedUser.name)
        console.log('  Email:', updatedUser.email)
        console.log('  Role:', updatedUser.role)
        console.log('')
        console.log('🎉 You can now access the CMS at: http://localhost:3000/admin/cms')
        console.log('')

    } catch (error) {
        console.error('Error:', error)
    } finally {
        await prisma.$disconnect()
    }
}

makeAdmin()
