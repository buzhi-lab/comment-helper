/**
 * LLM 评论生成器
 */

const fs = require('fs');
const path = require('path');

// 加载提示词
function loadPrompt() {
  const promptPath = path.join(__dirname, '../../prompts/comment-system.txt');
  try {
    return fs.readFileSync(promptPath, 'utf8');
  } catch (e) {
    return '';
  }
}

/**
 * 生成评论
 * @param {string} title 文档标题
 * @param {object} content 文档内容对象
 * @returns {Promise<string>} 生成的评论
 */
async function generateComment(title, content) {
  const systemPrompt = loadPrompt();
  
  // 提取文档正文
  const body = content.body || '';
  const plainText = body.replace(/[#*`\[\]]/g, '').slice(0, 2000); // 简单清理，限制长度
  
  // 构建用户提示
  const userPrompt = `文档标题: ${title}

文档内容:
${plainText}

请根据上述内容，生成一条友好、自然的评论。`;
  
  // 这里调用 LLM（需要配置 OpenClaw 的模型）
  // 暂时留空，后续通过 OpenClaw Agent 调用
  
  console.log('准备生成评论...');
  console.log('标题:', title);
  
  return null; // TODO: 实现 LLM 调用
}

module.exports = {
  generateComment
};
