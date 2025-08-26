const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: 'file:./dev.db'
    }
  }
})

async function main() {
  console.log('开始初始化生产环境数据库...')

  // 检查是否已经有账号
  const existingAccounts = await prisma.emailAccount.findMany()
  if (existingAccounts.length > 0) {
    console.log('默认账号已存在，跳过初始化')
    console.log('现有账号:', existingAccounts.map(a => a.email))
    return
  }

  // 创建默认账号
  const defaultAccounts = [
    {
      email: 'Steven@HH.email.cn',
      password: 'KftcWviBjFcgnwfJ',
      imapServer: 'imap.email.cn',
      imapPort: 993,
      smtpServer: 'smtp.email.cn',
      smtpPort: 465,
      isActive: true
    },
    {
      email: '18@HH.email.cn',
      password: 'yuHKfnKvCqmw6HNN',
      imapServer: 'imap.email.cn',
      imapPort: 993,
      smtpServer: 'smtp.email.cn',
      smtpPort: 465,
      isActive: true
    },
    {
      email: '168@HH.email.cn',
      password: 'KWf2YAGsPE5xWP3G',
      imapServer: 'imap.email.cn',
      imapPort: 993,
      smtpServer: 'smtp.email.cn',
      smtpPort: 465,
      isActive: true
    },
    {
      email: '1688@HH.email.cn',
      password: '4kIYwAgzCsaGQBMT',
      imapServer: 'imap.email.cn',
      imapPort: 993,
      smtpServer: 'smtp.email.cn',
      smtpPort: 465,
      isActive: true
    },
    {
      email: 'BOSS@HH.email.cn',
      password: 'EwGEZHiEjuqsdQj9',
      imapServer: 'imap.email.cn',
      imapPort: 993,
      smtpServer: 'smtp.email.cn',
      smtpPort: 465,
      isActive: true
    },
    {
      email: 'support@HH.email.cn',
      password: '76sbGb3kcryNP7jh',
      imapServer: 'imap.email.cn',
      imapPort: 993,
      smtpServer: 'smtp.email.cn',
      smtpPort: 465,
      isActive: true
    },
    {
      email: '99@HH.email.cn',
      password: 'tX7Vv2AsFZ2dBFV6',
      imapServer: 'imap.email.cn',
      imapPort: 993,
      smtpServer: 'smtp.email.cn',
      smtpPort: 465,
      isActive: true
    },
    {
      email: '520@HH.email.cn',
      password: 'ZSKpi62wtHKAqq2c',
      imapServer: 'imap.email.cn',
      imapPort: 993,
      smtpServer: 'smtp.email.cn',
      smtpPort: 465,
      isActive: true
    }
  ]

  console.log('创建默认账号...')
  const createdAccounts = await Promise.all(
    defaultAccounts.map(account => 
      prisma.emailAccount.create({
        data: account
      })
    )
  )

  console.log('成功创建账号:', createdAccounts.map(a => a.email))

  // 为每个账号创建一些示例邮件
  const sampleEmails = [
    {
      subject: '欢迎使用邮件管理系统',
      from: 'system@example.com',
      body: '欢迎使用我们的邮件管理系统！这是一个功能强大的多邮箱管理工具。',
      folder: 'inbox',
      isRead: false,
      isStarred: true
    },
    {
      subject: '会议通知',
      from: 'meeting@company.com',
      body: '请参加明天下午2点的产品会议。',
      folder: 'inbox',
      isRead: true,
      isStarred: false
    },
    {
      subject: '周报提醒',
      from: 'hr@company.com',
      body: '请记得在本周五之前提交您的周报。',
      folder: 'inbox',
      isRead: false,
      isStarred: false
    }
  ]

  console.log('创建示例邮件...')
  await Promise.all(
    createdAccounts.map(account =>
      Promise.all(
        sampleEmails.map(email =>
          prisma.email.create({
            data: {
              ...email,
              to: account.email,
              receivedAt: new Date(),
              accountId: account.id
            }
          })
        )
      )
    )
  )

  console.log('生产环境数据库初始化完成！')
}

main()
  .catch((e) => {
    console.error('生产环境数据库初始化失败:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })