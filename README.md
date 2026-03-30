# 语雀自动评论系统

## 快速开始

1. 编辑 `config/yuque-auto-comment.json`，填入你的 Token：
   ```json
   {
     "yuque": {
       "token": "s你的Token",
       "space": "NOVA"
     }
   }
   ```

2. 编辑 `prompts/comment-system.txt`，调整评论风格和内容要求

3. 启动定时任务：
   ```bash
   openclaw cron add --help
   ```

## 文件说明

- `config/` - 配置文件
- `scripts/yuque-comment/` - 核心代码
- `prompts/` - 提示词模板

## 查看日志

评论记录会写入 `scripts/yuque-comment/state.json`
