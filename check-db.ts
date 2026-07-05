import { PrismaClient } from "@prisma/client"
const p = new PrismaClient()
p.user.count()
  .then(c => { console.log("Users:", c); return p.$disconnect() })
  .catch(e => { console.error("Error:", e.message); return p.$disconnect() })
