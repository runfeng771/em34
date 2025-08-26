# Render 部署指南

## 概述

本项目已经配置为可以在 Render 平台上轻松部署。以下是将邮件管理系统部署到 Render 的完整指南。

## 部署前准备

### 1. 环境变量配置

项目已经包含了必要的环境变量配置：

**开发环境 (.env):**
```
DATABASE_URL="file:./db/custom.db"
NODE_ENV="development"
```

**生产环境 (.env.production):**
```
DATABASE_URL="file:./dev.db"
NODE_ENV="production"
```

### 2. 数据库初始化

项目包含自动数据库初始化功能，会在首次启动时创建默认邮件账号：

- Steven@HH.email.cn
- 18@HH.email.cn
- 168@HH.email.cn
- 1688@HH.email.cn
- BOSS@HH.email.cn
- support@HH.email.cn
- 99@HH.email.cn
- 520@HH.email.cn

## 部署步骤

### 方法一：使用 Render 控制台（推荐）

1. **登录 Render**
   - 访问 [render.com](https://render.com) 并登录您的账户

2. **创建新服务**
   - 点击 "New +" 按钮
   - 选择 "Web Service"

3. **连接代码仓库**
   - 选择您的代码仓库（GitHub, GitLab, 或 Bitbucket）
   - 选择包含此项目的仓库

4. **配置服务**
   - **名称**: `email-management-system`
   - **运行时**: `Node 18`
   - **构建命令**: `npm install && npm run build`
   - **启动命令**: `npm start`
   - **实例类型**: `Free` 或更高版本

5. **环境变量**
   添加以下环境变量：
   ```
   NODE_ENV=production
   DATABASE_URL=file:./dev.db
   ```

6. **磁盘配置**
   - 启用持久化磁盘
   - 大小：至少 1GB
   - 挂载路径：`/opt/render/project/src`

7. **健康检查**
   - 路径：`/api/health`
   - 检查间隔：60秒
   - 超时：10秒

8. **部署服务**
   - 点击 "Create Web Service"
   - 等待构建和部署完成

### 方法二：使用 render.yaml 文件

项目已包含 `render.yaml` 配置文件，您可以：

1. **确保 render.yaml 在根目录**
2. **在 Render 控制台导入配置**
   - 选择 "Blueprints"
   - 连接您的代码仓库
   - 选择包含 render.yaml 的分支
   - 点击 "Apply"

## 部署后验证

### 1. 检查服务状态
- 访问您的 Render 服务 URL
- 应该显示邮件管理系统的登录界面

### 2. 验证数据库初始化
- 首次启动时，检查日志确认数据库初始化成功
- 应该看到类似 "成功创建默认账号" 的日志

### 3. 测试邮件账号
- 确认所有 8 个默认邮件账号都已创建
- 测试账号切换功能
- 验证邮件列表加载正常

### 4. 测试核心功能
- 刷新邮件功能
- 撰写和发送邮件
- 邮件内容显示（包含滚动功能）
- 账号管理功能

## 故障排除

### 常见问题

#### 1. 数据库表不存在错误
```
Error [PrismaClientKnownRequestError]: The table `main.EmailAccount` does not exist
```

**解决方案：**
- 确保环境变量 `DATABASE_URL` 正确设置
- 检查磁盘权限和挂载路径
- 查看服务日志确认数据库初始化脚本运行正常

#### 2. 权限错误
```
Error: EACCES: permission denied, open './dev.db'
```

**解决方案：**
- 确保已配置持久化磁盘
- 检查文件权限设置
- 确认挂载路径正确

#### 3. 内存不足
- Free 版本内存有限，建议升级到 Standard 版本
- 优化数据库查询和缓存使用

#### 4. 构建失败
- 检查 Node.js 版本兼容性
- 确保所有依赖正确安装
- 查看构建日志了解具体错误

### 日志查看

在 Render 控制台中：
1. 进入您的服务页面
2. 点击 "Logs" 标签
3. 查看实时日志和历史日志

### 性能优化

#### 1. 缓存优化
- 项目已实现智能邮件缓存机制
- 避免重复获取已存在的邮件
- 支持增量更新

#### 2. 数据库优化
- 使用 SQLite 轻量级数据库
- 定期清理过期邮件数据
- 优化查询性能

#### 3. 前端优化
- 实现虚拟滚动（长列表）
- 懒加载组件
- 优化图片和资源加载

## 安全考虑

### 1. 环境变量
- 不要在代码中硬编码敏感信息
- 使用 Render 的环境变量功能
- 定期轮换密码和访问令牌

### 2. 数据库安全
- 定期备份数据库文件
- 监控数据库访问日志
- 限制数据库文件权限

### 3. 网络安全
- 使用 HTTPS
- 配置适当的 CORS 策略
- 监控异常访问模式

## 监控和维护

### 1. 性能监控
- 使用 Render 的监控工具
- 设置性能告警
- 定期检查资源使用情况

### 2. 日志监控
- 配置日志聚合
- 设置错误告警
- 定期分析日志模式

### 3. 定期维护
- 更新依赖包
- 清理临时文件
- 优化数据库性能

## 联系支持

如果遇到部署问题，请：

1. 检查 Render 文档
2. 查看项目 GitHub Issues
3. 联系技术支持

---

**注意：** 本项目使用 SQLite 数据库，适合中小规模部署。对于大规模生产环境，建议考虑使用 PostgreSQL 或 MySQL 等更强大的数据库系统。