/**
 * 语雀自动评论 - 主入口
 * 每3分钟执行一次
 */

const fs = require('fs');
const path = require('path');
const config = require('../config/yuque-auto-comment.json');
const { fetchDocs, fetchDocContent, postComment } = require('./api');
const { generateComment } = require('./commentGenerator');

// 状态文件路径
const STATE_FILE = path.join(__dirname, 'state.json');

// 加载状态
function loadState() {
  try {
    if (fs.existsSync(STATE_FILE)) {
      return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
    }
  } catch (e) {
    console.error('加载状态失败:', e);
  }
  return { commentedDocs: [], lastRun: null };
}

// 保存状态
function saveState(state) {
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
}

// 主函数
async function main() {
  console.log('=== 语雀自动评论任务开始 ===');
  
  const state = loadState();
  const { token, space } = config.yuque;
  
  if (!token || token === 'YOUR_TOKEN_HERE') {
    console.error('请先在 config/yuque-auto-comment.json 中配置 Token');
    process.exit(1);
  }

  try {
    // 1. 获取知识库列表
    const repos = await fetchRepos(token, space);
    console.log(`发现 ${repos.length} 个知识库`);

    // 2. 遍历知识库，获取新文档
    for (const repo of repos) {
      const docs = await fetchDocs(token, space, repo.id);
      
      for (const doc of docs) {
        // 跳过已评论的文档
        if (state.commentedDocs.includes(doc.id)) {
          continue;
        }

        // 跳过非首次发布的（可以根据 created_at 和 updated_at 判断）
        // 这里简化处理：只要未评论就评论
        
        console.log(`发现新文档: ${doc.title} (${doc.id})`);
        
        // 3. 获取文档内容
        const content = await fetchDocContent(token, space, repo.id, doc.id);
        
        // 4. 生成评论
        const comment = await generateComment(doc.title, content);
        
        if (comment) {
          // 5. 发送评论
          await postComment(token, space, repo.id, doc.id, comment);
          
          // 6. 记录状态
          state.commentedDocs.push(doc.id);
          saveState(state);
          
          console.log(`评论已发送: ${comment}`);
        }
      }
    }

    state.lastRun = new Date().toISOString();
    saveState(state);
    
  } catch (error) {
    console.error('执行失败:', error.message);
  }
  
  console.log('=== 任务完成 ===');
}

// 运行
main();
