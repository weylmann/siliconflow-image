# 上传到 GitHub

## 方法 1：使用命令行（需要安装 gh CLI）

```bash
# 安装 gh CLI（如果未安装）
# Windows: winget install --id GitHub.cli
# macOS: brew install gh
# Linux: sudo apt install gh

# 登录 GitHub
github auth login

# 创建新仓库并上传
cd C:\Users\user\.openclaw\workspace\github-uploads\siliconflow-image
git init
git add .
git commit -m "Initial commit: SiliconFlow Image Generator"
git branch -M main

# 创建 GitHub 仓库（替换 yourusername 为你的用户名）
gh repo create siliconflow-image --public --source=. --push

# 或者手动添加远程仓库
git remote add origin https://github.com/yourusername/siliconflow-image.git
git push -u origin main
```

## 方法 2：手动上传（通过 GitHub 网站）

1. 访问 https://github.com/new
2. 输入仓库名：`siliconflow-image`
3. 选择 "Public" 或 "Private"
4. 点击 "Create repository"
5. 在页面中选择 "uploading an existing file"
6. 上传本目录下的所有文件（除了 node_modules 和 .env）

## 上传前检查清单

- [ ] 已删除 `generated-*.png` 等生成的图片
- [ ] 已删除 `.env` 文件（包含 API Key）
- [ ] 已添加 `.env.example` 作为配置示例
- [ ] README.md 已完善

## 文件说明

```
siliconflow-image/
├── .env.example          # 环境变量示例（可提交）
├── .gitignore           # Git 忽略规则
├── LICENSE              # MIT 许可证
├── README.md            # 项目说明
├── package.json         # NPM 配置
├── siliconflow-image.mjs # 主程序
└── examples/            # 示例图片
    ├── avatar-anime.png
    ├── avatar-chibi.png
    ├── avatar-disney.png
    ├── avatar-flat.png
    └── ...
```

## 重要提醒

⚠️ **不要将 `.env` 文件上传到 GitHub！**  
里面包含你的 API Key，泄露可能导致账户被盗用。

正确做法：
1. 将 `.env` 添加到 `.gitignore`
2. 提供 `.env.example` 作为配置示例
3. 用户在本地创建自己的 `.env` 文件
