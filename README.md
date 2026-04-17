# 📘 工程经济学课程学习网站 - 完整使用与部署教程

> 本教程面向零基础小白，从注册到上线，一步一步照着做就能完成！

---

## 📁 项目文件结构

```
eng-econ-site/
├── index.html          ← 网站主页面（包含所有模块的HTML结构）
├── styles.css          ← 样式文件（控制网站外观）
├── script.js           ← 交互逻辑（PPT预览、AI对话、留言等功能）
├── assets/             ← 图片等静态资源文件夹
├── files/
│   ├── ppts/           ← 📊 PPT文件存放处（存放转为PDF格式的PPT）
│   ├── pdfs/           ← 📄 论文报告PDF文件存放处
│   └── knowledge/      ← 📚 其他学习资料
└── README.md           ← 本教程文件
```

---

## 🚀 快速部署步骤（GitHub Pages 免费上线）

### 第一步：注册 GitHub 账号

1. 打开 [https://github.com](https://github.com)
2. 点击右上角 **Sign up** 注册账号
3. 填写用户名、邮箱、密码，完成注册
4. 到邮箱中点击验证链接激活账号

### 第二步：创建网站仓库

1. 登录 GitHub 后，点击右上角 **+** → **New repository**
2. 填写仓库信息：
   - **Repository name**: `eng-econ-site`（或你喜欢的名字）
   - **Description**: 工程经济学课程学习共享网站
   - **Public** ✅ 选择公开（必须选公开才能用GitHub Pages）
3. 点击 **Create repository**

### 第三步：上传网站文件

**方法A：网页直接上传（推荐小白使用）**

1. 在仓库页面，点击 **Add file** → **Upload files**
2. 把以下文件全部拖拽到上传区域：
   - `index.html`
   - `styles.css`
   - `script.js`
3. 点击 **Commit changes** 提交
4. 重复上传 `files/` 文件夹中的文件（如PPT和PDF）

**方法B：使用 Git 命令行上传**

```bash
# 1. 在电脑上安装Git: https://git-scm.com/downloads
# 2. 打开命令行，进入项目文件夹
cd eng-econ-site

# 3. 初始化Git仓库
git init

# 4. 添加所有文件
git add .

# 5. 提交
git commit -m "初始提交：工程经济学课程网站"

# 6. 关联远程仓库（替换为你的GitHub用户名）
git remote add origin https://github.com/你的用户名/eng-econ-site.git

# 7. 推送到GitHub
git branch -M main
git push -u origin main
```

### 第四步：开启 GitHub Pages

1. 进入你的仓库页面
2. 点击 **Settings**（设置）标签
3. 左侧菜单找到 **Pages**
4. 在 **Build and deployment** 下：
   - **Source**: 选择 **Deploy from a branch**
   - **Branch**: 选择 **main**，文件夹选择 **/ (root)**
5. 点击 **Save**
6. 等待1-2分钟，页面会显示你的网站地址：
   ```
   https://你的用户名.github.io/eng-econ-site/
   ```
7. 点击链接即可访问你的网站！

### 第五步：更新网站内容

以后每次修改文件后，只需重新上传即可：

1. 进入仓库页面
2. 找到要修改的文件，点击铅笔图标编辑
3. 或点击 **Add file** → **Upload files** 上传新文件
4. 提交后等待1-2分钟自动更新

---

## 📊 添加PPT文件

### 操作步骤

1. **转换格式**：打开你的PPT文件 → 文件 → 另存为 → 格式选择 **PDF**
2. **上传文件**：把PDF文件上传到 `files/ppts/` 文件夹
3. **注册文件**：打开 `script.js`，找到 `chapters` 数组，添加文件名

### 示例

假设你上传了文件 `第2章-资金时间价值-课堂汇报.pdf`：

```javascript
{
    id: 'ch2',
    title: '资金的时间价值与等值计算',
    classroom: ['第2章-资金时间价值-课堂汇报.pdf'],  // ← 在这里添加
    homework: []
},
```

4. **重新部署**：重新上传 `script.js` 到GitHub

### 文件命名建议

- 课堂汇报：`第X章-课堂汇报-组长名.pdf`
- 课后作业：`第X章-课后作业-你的名字.pdf`

---

## 📄 添加论文/报告

### 操作步骤

1. 把PDF文件上传到 `files/pdfs/` 文件夹
2. 打开 `script.js`，找到 `papers` 数组，添加一条记录

### 示例

```javascript
{
    title: '资金时间价值在工程项目决策中的应用研究',
    author: '张三',
    date: '2025-11-15',
    category: 'thesis',  // 可选: thesis/reflection/analysis/practice
    file: 'files/pdfs/论文1-资金时间价值应用.pdf'
},
{
    title: '工程经济学课程学习心得体会',
    author: '李四',
    date: '2025-12-01',
    category: 'reflection',
    file: 'files/pdfs/学习心得-李四.pdf'
}
```

### 分类说明

| category值 | 含义 | 标签颜色 |
|-----------|------|---------|
| thesis | 课程小论文 | 绿色 |
| reflection | 学习心得 | 蓝色 |
| analysis | 经济分析报告 | 橙色 |
| practice | 价值工程实践 | 红色 |

---

## 🤖 AI功能配置

### 推荐方案：智谱AI（GLM）- 免费额度

#### 第一步：获取API Key

1. 打开 [https://open.bigmodel.cn/](https://open.bigmodel.cn/)
2. 注册/登录账号（支持手机号注册）
3. 进入控制台 → API Keys → 创建新的API Key
4. 复制生成的Key（只显示一次，请妥善保存）

> 💡 新用户通常会赠送免费token额度，足够日常学习使用。

#### 第二步：配置到网站

1. 打开 `script.js` 文件
2. 找到文件顶部的 `AI_CONFIG` 配置区域
3. 把你的API Key粘贴到 `apiKey` 后面的引号中：

```javascript
const AI_CONFIG = {
    apiKey: '你的API Key粘贴到这里',  // ← 替换这里
    apiUrl: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
    model: 'glm-4-flash',  // 免费模型
    systemPrompt: '...'     // 不需要修改
};
```

4. 保存文件并重新上传到GitHub

#### 第三步：使用AI功能

- 打开网站 → AI学习助手
- 选择功能类型（知识点梳理/错题解析/拓展资料/实时问答）
- 输入问题，点击发送即可获得AI回复

### 备用方案：如果不想配置API

AI功能区域中的"基础学习资源"板块（知识点梳理、错题整理、课外案例、历年真题）**不需要API即可使用**，内容已内置在HTML中。

---

## 💬 留言功能配置

### 方案一：Giscus（推荐，多人共享）

Giscus基于GitHub Discussions，支持多人实时留言，完全免费。

#### 配置步骤

1. 确保你的GitHub仓库是 **Public**（公开）
2. 进入仓库 **Settings** → **Features** → 勾选 **Discussions**
3. 打开 [https://giscus.app](https://giscus.app)
4. 按页面指引填写信息：
   - **仓库**: `你的用户名/你的仓库名`
   - **Discussion Category**: 选择 `Announcements`
5. 页面会生成一段 `<script>` 代码
6. 打开 `index.html`，找到"模块5"区域中的注释代码块
7. 取消注释（删除 `<!--` 和 `-->`），替换为生成的代码
8. 保存并重新部署

### 方案二：本地留言板（零配置）

网站已内置本地存储版留言板，无需任何配置即可使用。

> ⚠️ 注意：本地留言板数据存储在每个用户的浏览器中，不同用户之间无法共享留言。如需多人互动，请配置Giscus。

---

## ✏️ 个性化修改指南

### 修改小组信息

打开 `index.html`，搜索"小组信息"，找到以下区域：

```html
<p><strong>专业班级：</strong>XX工程类XX班</p>
<p><strong>课程名称：</strong>工程经济学</p>
<p><strong>指导教师：</strong>XXX 老师</p>
```

把 `XX` 替换为你的真实信息即可。

### 修改成员信息

搜索"member-item"，修改每个成员的姓名和分工：

```html
<div class="member-item">
    <div class="member-avatar">👤</div>
    <div class="member-info">
        <span class="member-name">你的真实姓名</span>
        <span class="member-role">组长 · 你的分工</span>
    </div>
</div>
```

### 修改网站主题色

打开 `styles.css`，修改顶部的CSS变量：

```css
:root {
    --primary: #1a5276;        /* 修改这里改变主色调 */
    --primary-light: #2980b9;  /* 修改这里改变强调色 */
}
```

### 修改学习时间线进度

搜索"timeline-item"，修改每个时间节点的标记：
- `✅` 表示已完成
- `🔄` 表示进行中
- `⏳` 表示未开始

---

## ❓ 常见问题排查

### Q1: 网站打不开或显示404

- 确认仓库是 **Public**（公开）
- 确认GitHub Pages已开启，分支选择正确
- 等待2-3分钟让部署生效
- 确认 `index.html` 在仓库根目录

### Q2: PPT/PDF文件无法预览

- 确认文件已上传到正确的文件夹路径
- 确认文件名与 `script.js` 中配置的完全一致（区分大小写）
- 确认 `files/ppts/` 和 `files/pdfs/` 文件夹中的文件是通过GitHub上传的
- ⚠️ **注意**：GitHub Pages有文件大小限制，单个文件不超过25MB

### Q3: AI功能无法使用

- 确认已正确填写 `API Key`
- 确认API Key没有过期
- 打开浏览器控制台（F12）查看错误信息
- 确认智谱AI账户还有可用额度

### Q4: 手机端显示异常

- 网站已做响应式适配，刷新页面试试
- 清除浏览器缓存后重试
- 确认使用的是最新版Chrome/Safari浏览器

### Q5: 留言无法显示/不同步

- 如果使用本地留言板，数据仅在当前浏览器中
- 如需多人共享，请配置Giscus（见上方教程）

### Q6: 如何更新网站内容

- 修改文件后重新上传到GitHub
- 或在GitHub网页上直接编辑文件
- 等待1-2分钟自动更新

---

## 📞 技术支持

如有问题，请检查：
1. 浏览器控制台（按F12打开）的错误信息
2. GitHub仓库的Actions标签页中的部署日志
3. 确认所有文件路径和配置正确

---

## 📋 功能清单

| 功能 | 状态 | 说明 |
|------|------|------|
| 首页-课程总览 | ✅ 完成 | 小组信息、课程方向、学习进度 |
| PPT在线预览 | ✅ 完成 | 支持翻页、缩放、全屏 |
| 论文在线阅读 | ✅ 完成 | 支持PDF翻页、下载 |
| 知识点梳理 | ✅ 完成 | 内置核心公式和考点 |
| 错题整理 | ✅ 完成 | 内置示例，可自定义添加 |
| AI知识点梳理 | ✅ 完成 | 需配置API Key |
| AI错题解析 | ✅ 完成 | 需配置API Key |
| AI拓展资料 | ✅ 完成 | 需配置API Key |
| AI实时问答 | ✅ 完成 | 需配置API Key |
| 本地留言板 | ✅ 完成 | 零配置可用 |
| Giscus留言 | ⏳ 待配置 | 需按教程配置 |
| 手机端适配 | ✅ 完成 | 响应式设计 |
| GitHub Pages部署 | ✅ 完成 | 免费托管 |

---

**祝课程学习顺利！🎓**
