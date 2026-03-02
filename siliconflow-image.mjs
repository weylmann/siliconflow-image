#!/usr/bin/env node
/**
 * SiliconFlow 图像生成脚本
 * 使用 FLUX 或 Kolors 模型生成图片
 * 
 * 使用方法:
 *   node siliconflow-image.mjs [选项] "图片描述"
 * 
 * 选项:
 *   --model <模型>    模型名称 (默认: flux-schnell)
 *   --size <尺寸>     图片尺寸 (默认: 1024x1024)
 *   --output <文件>   输出文件名
 * 
 * 示例:
 *   node siliconflow-image.mjs "一只可爱的橘猫在弹钢琴"
 *   node siliconflow-image.mjs --model flux-dev "cyberpunk city"
 *   node siliconflow-image.mjs --model kolors "山水画"
 */

import fs from 'fs';
import path from 'path';

// 从环境变量获取 API Key
const API_KEY = process.env.SILICONFLOW_API_KEY;

// 可用模型列表
const MODELS = {
  "flux-schnell": "black-forest-labs/FLUX.1-schnell",
  "flux-dev": "black-forest-labs/FLUX.1-dev",
  "kolors": "kwai-kolors/kolors"
};

/**
 * 生成图像
 * @param {string} prompt - 图片描述
 * @param {Object} options - 选项
 * @returns {Promise<string>} 图片 URL
 */
export async function generateImage(prompt, options = {}) {
  if (!API_KEY) {
    throw new Error("请设置 SILICONFLOW_API_KEY 环境变量或在 .env 文件中配置");
  }
  
  const modelKey = options.model || "flux-schnell";
  const model = MODELS[modelKey] || modelKey;
  
  const url = "https://api.siliconflow.cn/v1/images/generations";
  
  const body = {
    model: model,
    prompt: prompt,
    n: 1,
    size: options.size || "1024x1024",
    seed: options.seed || Math.floor(Math.random() * 1000000)
  };
  
  try {
    console.log("🎨 正在生成图像...");
    console.log(`   提示词: ${prompt}`);
    console.log(`   模型: ${modelKey}`);
    
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });
    
    if (!response.ok) {
      const error = await response.text();
      throw new Error(`API error: ${response.status} - ${error}`);
    }
    
    const data = await response.json();
    
    if (data.data && data.data[0] && data.data[0].url) {
      console.log("✅ 图像生成成功!");
      console.log(`   URL: ${data.data[0].url}`);
      
      // 下载图片
      if (options.output) {
        const imgResponse = await fetch(data.data[0].url);
        const imgBuffer = await imgResponse.arrayBuffer();
        fs.writeFileSync(options.output, Buffer.from(imgBuffer));
        console.log(`   已保存: ${options.output}`);
      }
      
      return data.data[0].url;
    } else {
      throw new Error("No image URL in response");
    }
    
  } catch (error) {
    console.error("❌ 图像生成失败:", error.message);
    throw error;
  }
}

// 主程序
function main() {
  let model = "flux-schnell";
  let size = "1024x1024";
  let outputFile = null;
  let promptParts = [];

  for (let i = 2; i < process.argv.length; i++) {
    const arg = process.argv[i];
    if (arg === "--model" && i + 1 < process.argv.length) {
      model = process.argv[i + 1];
      i++;
    } else if (arg === "--size" && i + 1 < process.argv.length) {
      size = process.argv[i + 1];
      i++;
    } else if (arg === "--output" && i + 1 < process.argv.length) {
      outputFile = process.argv[i + 1];
      i++;
    } else {
      promptParts.push(arg);
    }
  }

  const prompt = promptParts.join(" ");

  if (!prompt) {
    console.log("Usage: node siliconflow-image.mjs [选项] \"图片描述\"");
    console.log("       node siliconflow-image.mjs \"一只可爱的橘猫在弹钢琴\"");
    console.log("");
    console.log("选项:");
    console.log("  --model <模型>    模型名称 (默认: flux-schnell)");
    console.log("  --size <尺寸>     图片尺寸 (默认: 1024x1024)");
    console.log("  --output <文件>   输出文件名");
    console.log("");
    console.log("可用模型:");
    console.log("  - flux-schnell  (默认) - 速度快, 4步生成");
    console.log("  - flux-dev      - 质量高, 更多细节");
    console.log("  - kolors        - 中文理解好");
    process.exit(1);
  }

  if (!outputFile) {
    outputFile = `generated-${Date.now()}.png`;
  }

  generateImage(prompt, { model, size, output: outputFile })
    .catch(() => process.exit(1));
}

// 如果是直接运行此文件
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
