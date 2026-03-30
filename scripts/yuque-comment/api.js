/**
 * 语雀 API 调用
 */

const YUQUE_API = 'https://www.yuque.com/api/v2';

// 获取知识库列表
async function fetchRepos(token, space) {
  const res = await fetch(`${YUQUE_API}/spaces/${space}/repos`, {
    headers: {
      'X-Auth-Token': token
    }
  });
  
  if (!res.ok) {
    throw new Error(`获取知识库失败: ${res.status}`);
  }
  
  const data = await res.json();
  return data.data || [];
}

// 获取文档列表
async function fetchDocs(token, space, repoId) {
  const res = await fetch(`${YUQUE_API}/spaces/${space}/repos/${repoId}/docs`, {
    headers: {
      'X-Auth-Token': token
    }
  });
  
  if (!res.ok) {
    throw new Error(`获取文档列表失败: ${res.status}`);
  }
  
  const data = await res.json();
  return data.data || [];
}

// 获取文档详情（含正文）
async function fetchDocContent(token, space, repoId, docId) {
  const res = await fetch(`${YUQUE_API}/spaces/${space}/repos/${repoId}/docs/${docId}`, {
    headers: {
      'X-Auth-Token': token
    }
  });
  
  if (!res.ok) {
    throw new Error(`获取文档内容失败: ${res.status}`);
  }
  
  const data = await res.json();
  return data.data || {};
}

// 发送评论
async function postComment(token, space, repoId, docId, content) {
  const res = await fetch(`${YUQUE_API}/spaces/${space}/repos/${repoId}/docs/${docId}/comments`, {
    method: 'POST',
    headers: {
      'X-Auth-Token': token,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ content })
  });
  
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`发送评论失败: ${res.status} - ${err}`);
  }
  
  return await res.json();
}

module.exports = {
  fetchRepos,
  fetchDocs,
  fetchDocContent,
  postComment
};
