const { PrismaClient } = require('@prisma/client')

async function testApp() {
  console.log('开始测试应用程序...')
  
  try {
    // 测试数据库连接
    const prisma = new PrismaClient()
    await prisma.$connect()
    console.log('✓ 数据库连接成功')
    
    // 测试账号查询
    const accounts = await prisma.emailAccount.findMany()
    console.log(`✓ 找到 ${accounts.length} 个邮件账号`)
    
    if (accounts.length > 0) {
      console.log('邮件账号列表:')
      accounts.forEach((account, index) => {
        console.log(`${index + 1}. ${account.email}`)
      })
    } else {
      console.log('⚠ 没有找到邮件账号，可能需要初始化数据库')
    }
    
    // 测试邮件查询
    const emails = await prisma.email.findMany()
    console.log(`✓ 找到 ${emails.length} 封邮件`)
    
    await prisma.$disconnect()
    console.log('✓ 测试完成')
    
  } catch (error) {
    console.error('✗ 测试失败:', error.message)
    process.exit(1)
  }
}

testApp()