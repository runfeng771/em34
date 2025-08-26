import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// 获取数据库 URL，如果没有环境变量则使用默认路径
const getDatabaseUrl = () => {
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL
  }
  
  // 生产环境默认路径
  if (process.env.NODE_ENV === 'production') {
    return 'file:./db/custom.db'
  }
  
  // 开发环境默认路径
  return 'file:./db/custom.db'
}

// 确保数据库目录存在
const ensureDatabaseDirectory = () => {
  if (typeof window !== 'undefined') {
    // Skip in browser environment
    return
  }
  
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const fs = require('fs')
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const path = require('path')
    
    if (process.env.NODE_ENV === 'production') {
      const dbDir = path.dirname('./dev.db')
      if (!fs.existsSync(dbDir)) {
        fs.mkdirSync(dbDir, { recursive: true })
      }
    } else {
      const dbDir = path.dirname('./db/custom.db')
      if (!fs.existsSync(dbDir)) {
        fs.mkdirSync(dbDir, { recursive: true })
      }
    }
  } catch (error) {
    console.error('Failed to ensure database directory:', error)
  }
}

// 初始化数据库目录
ensureDatabaseDirectory()

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
    datasources: {
      db: {
        url: getDatabaseUrl()
      }
    }
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
