const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function makeAdmin() {
    try {
        // Get the first user (or you can specify by email)
        const user = await prisma.user.findFirst({
            orderBy: { createdAt: 'asc' }
        })

        if (!user) {
            console.log('❌ No users found in database')
            console.log('Please create a user first by registering at http://localhost:3000/register')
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
