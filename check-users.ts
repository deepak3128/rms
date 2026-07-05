import { PrismaClient } from "@prisma/client"
const p = new PrismaClient()
p.user.findMany({ select: { email: true, role: true, isActive: true } })
  .then(users => { console.log(JSON.stringify(users, null, 2)); return p.$disconnect() })
  .catch(e => { console.error(e); return p.$disconnect() })
