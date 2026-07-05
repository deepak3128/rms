import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function test() {
  // Test looking up a seed user
  const email = "aman@tandooriflame.in"
  const password = "password123"

  const user = await prisma.user.findUnique({ where: { email } })
  
  if (!user) {
    console.log("ERROR: User not found by email:", email)
    return
  }
  
  console.log("Found user:", user.email, "role:", user.role)
  
  const isValid = await bcrypt.compare(password, user.password)
  console.log("Password match:", isValid)
  
  // Also test with non-lowercase email
  const user2 = await prisma.user.findUnique({ where: { email: "AMAN@TANDOORIFLAME.IN" } })
  console.log("Uppercase lookup found:", !!user2)
  
  await prisma.$disconnect()
}

test().catch(console.error)
