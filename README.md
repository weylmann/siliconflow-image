# SiliconFlow Image Generator

🎨 使用 SiliconFlow API 生成 AI 图像的 Node.js 命令行工具。

支持 FLUX、Kolors 等多种模型。

## 功能特性

- ✅ 支持多种模型：FLUX.1-schnell、FLUX.1-dev、Kwai Kolors
- ✅ 中文提示词优化支持
- ✅ 自动下载保存图片
- ✅ 自定义图片尺寸
- ✅ 批量生成功能

## 安装

```bash
# 克隆仓库
git clone https://github.com/yourusername/siliconflow-image.git
cd siliconflow-image

# 安装依赖
npm install
```

## 配置

创建 `.env` 文件并添加你的 SiliconFlow API Key：

```env
SILICONFLOW_API_KEY=sk-your-api-key-here
```

或者设置环境变量：

```bash
export SILICONFLOW_API_KEY=sk-your-api-key-here
```

## 使用方法

### 命令行

```bash
# 生成图片（默认使用 flux-schnell）
node siliconflow-image.mjs "一只可爱的橘猫在弹钢琴"

# 使用高质量模型
node siliconflow-image.mjs --model flux-dev "futuristic city, cyberpunk style"

# 使用中文优化模型
node siliconflow-image.mjs --model kolors "山水画，中国传统风格"

# 指定输出文件名
node siliconflow-image.mjs --output mycat.png "a cute cat"

# 指定图片尺寸
node siliconflow-image.mjs --size 1024x768 "beautiful landscape"
```

### 可用模型

| 模型 | ID | 说明 |
|------|-----|------|
| FLUX.1-schnell | `flux-schnell` | 默认，速度快，4步生成 |
| FLUX.1-dev | `flux-dev` | 质量高，细节丰富 |
| Kwai Kolors | `kolors` | 中文理解好 |

### 可用尺寸

- `1024x1024` (默认)
- `1024x768`
- `768x1024`
- `512x512`

## 作为模块使用

```javascript
import { generateImage } from './siliconflow-image.mjs';

const imageUrl = await generateImage("一只可爱的猫咪", {
  model: "flux-schnell",
  size: "1024x1024",
  output: "cat.png"
});

console.log("图片已生成:", imageUrl);
```

## 示例图片

查看 `examples/` 目录下的示例图片：

- `avatar-anime.png` - 动漫风格头像
- `avatar-chibi.png` - Q版风格头像
- `avatar-disney.png` - 迪士尼风格头像

## 获取 API Key

1. 访问 [SiliconFlow](https://cloud.siliconflow.cn/)
2. 注册账号
3. 在控制台获取 API Key

## 许可证

MIT

## 致谢

- [SiliconFlow](https://siliconflow.cn/) 提供 API 服务
- [FLUX](https://blackforestlabs.ai/) 模型支持
- [Kwai Kolors](https://github.com/Kwai-Kolors/Kolors) 中文模型
