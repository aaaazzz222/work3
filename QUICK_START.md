# CulinaryCanvas - 快速启动指南

## 第一步：确保 MongoDB 正在运行

### macOS (使用 Homebrew)
```bash
# 启动 MongoDB
brew services start mongodb-community

# 检查状态
brew services list | grep mongodb
```

### Linux
```bash
sudo systemctl start mongod
sudo systemctl status mongod
```

### Windows
打开"服务"应用，启动 MongoDB 服务

### 使用 MongoDB Atlas (云数据库)
如果你想使用云数据库而不是本地安装：
1. 注册 [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. 创建免费集群
3. 获取连接字符串
4. 更新 `.env` 文件中的 `MONGODB_URI`

## 第二步：启动服务器

```bash
# 确保在 CulinaryCanvas 目录中
cd /Users/zishen/Desktop/作业项目/CulinaryCanvas

# 启动服务器
npm start

# 或者使用开发模式（自动重启）
npm run dev
```

你应该看到：
```
MongoDB Connected: localhost
Server running in development mode on port 5000
```

## 第三步：测试 API

### 方法 1：使用 cURL

**1. 注册用户**
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'
```

**2. 登录（保存返回的 token）**
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

**3. 创建食谱（用上面获取的 token 替换 YOUR_TOKEN）**
```bash
curl -X POST http://localhost:5000/api/recipes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "意大利面",
    "ingredients": ["面条", "番茄酱", "肉酱"],
    "instructions": "煮面，加酱料",
    "prepTime": 20
  }'
```

**4. 获取所有食谱**
```bash
curl -X GET http://localhost:5000/api/recipes \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 方法 2：使用 Postman

1. 打开 Postman
2. 创建新请求
3. 按照上面的 API 端点进行测试
4. 在 Headers 中添加 `Authorization: Bearer <your_token>`

### 方法 3：使用 VS Code REST Client

1. 安装 VS Code 扩展：**REST Client**
2. 打开项目中的 `test.http` 文件
3. 点击每个请求上方的 "Send Request"
4. 先执行注册/登录，复制 token
5. 将 token 粘贴到文件顶部的 `@token` 变量中
6. 测试其他 API 端点

## 第四步：验证功能

确保测试以下功能：

### 认证功能
- [ ] 用户注册（新用户）
- [ ] 尝试用相同邮箱再次注册（应该失败）
- [ ] 用户登录（正确密码）
- [ ] 用错误密码登录（应该失败）
- [ ] 获取当前用户信息（需要 token）

### 食谱 CRUD
- [ ] 创建新食谱（需要 token）
- [ ] 获取所有自己的食谱
- [ ] 获取单个食谱详情
- [ ] 更新食谱
- [ ] 删除食谱

### 授权验证
- [ ] 尝试不带 token 访问食谱 API（应该返回 401）
- [ ] 尝试用无效 token 访问（应该返回 401）

## 常见问题

### Q: MongoDB 连接失败
**A:** 确保 MongoDB 正在运行：
```bash
# macOS
brew services start mongodb-community

# 检查是否运行
ps aux | grep mongod
```

### Q: 端口 5000 已被占用
**A:** 方法 1 - 修改 `.env` 文件中的 PORT 为其他值（如 5001）

方法 2 - 杀掉占用端口的进程：
```bash
lsof -ti:5000 | xargs kill -9
```

### Q: JWT token 无效
**A:**
- 确保格式正确：`Authorization: Bearer <token>`
- 检查 token 前后没有多余空格
- Token 可能已过期，重新登录获取新 token

### Q: 密码验证失败
**A:** 确保密码至少 6 个字符，在注册和登录时使用相同的密码

## 项目结构说明

```
CulinaryCanvas/
├── models/              # 数据模型（User, Recipe）
│   ├── User.js         # 用户模型 + 密码加密 + JWT 方法
│   └── Recipe.js       # 食谱模型
├── controllers/         # 业务逻辑
│   ├── authController.js    # 注册/登录/获取用户
│   └── recipeController.js  # CRUD 操作
├── routes/             # 路由定义
│   ├── userRoutes.js   # /api/users 路由
│   └── recipeRoutes.js # /api/recipes 路由
├── middleware/         # 中间件
│   ├── authMiddleware.js    # JWT 验证
│   └── errorHandler.js      # 错误处理
├── config/             # 配置
│   └── db.js          # MongoDB 连接
├── .env               # 环境变量（不要提交到 Git）
├── server.js          # 应用入口
└── test.http          # API 测试文件
```

## 提交到 GitHub

```bash
# 初始化 git 仓库
git init

# 添加所有文件
git add .

# 创建首次提交
git commit -m "Initial commit: Complete CulinaryCanvas API"

# 在 GitHub 上创建私有仓库，然后：
git remote add origin https://github.com/your-username/CulinaryCanvas.git
git branch -M main
git push -u origin main
```

## 评分要点检查清单

### 功能实现 (40%)
- [✓] 用户注册接口
- [✓] 用户登录接口
- [✓] 创建食谱
- [✓] 获取所有食谱
- [✓] 更新食谱
- [✓] 删除食谱

### 认证与授权 (30%)
- [✓] bcrypt 密码加密
- [✓] JWT token 生成
- [✓] JWT 验证中间件
- [✓] 用户只能操作自己的食谱

### 代码结构与质量 (20%)
- [✓] MVC 架构清晰
- [✓] 统一错误处理
- [✓] 代码注释完整
- [✓] 输入验证

### Mongoose 实现 (10%)
- [✓] User 模型正确定义
- [✓] Recipe 模型正确定义
- [✓] 引用关系（author）
- [✓] Schema 验证

## 需要帮助？

查看完整文档：`README.md`
