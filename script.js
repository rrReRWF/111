/* ============================================
   工程经济学课程学习网站 - JavaScript交互逻辑
   包含：PPT预览、PDF阅读、AI对接、留言系统
   ============================================ */

// ============================================
// 🔑 AI配置区域 - 在这里填入你的API Key
// ============================================
const AI_CONFIG = {
    // 推荐使用智谱AI(GLM)的免费额度
    // 注册地址: https://open.bigmodel.cn/
    // 新用户通常赠送免费token
    apiKey: '',  // ⬅️ 在这里粘贴你的API Key
    
    // 智谱AI的API地址（不需要修改）
    apiUrl: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
    
    // 使用的模型（glm-4-flash 是免费模型）
    model: 'glm-4-flash',
    
    // 系统提示词
    systemPrompt: `你是一位资深的工程经济学课程助教，拥有丰富的教学经验。你的任务是帮助学生：
1. 梳理工程经济学核心知识点、公式和方法
2. 解答学生在学习过程中遇到的问题
3. 提供与工程经济相关的实际应用案例
4. 将工程经济学理论与现实生活相联系

请用通俗易懂的语言回答，公式用标准格式展示，重点内容用加粗标注。
工程经济学核心内容范围：资金时间价值、等值计算、经济评价指标(NPV/IRR/投资回收期等)、
不确定性与风险分析(盈亏平衡/敏感性分析)、价值工程、工程项目可行性研究、设备更新分析、
项目融资与成本分析等。

注意：不要提供考试相关的内容，重点关注实际应用和生活化案例。`
};


// ============================================
// 📚 章节与PPT文件配置（10个章节）
// ============================================
// ⚠️ 使用说明：
// 1. 将PPT另存为PDF格式
// 2. 放入 files/ppts/ 文件夹
// 3. 在对应章节的 classroom 或 homework 数组中添加文件名
// 4. 重新部署网站即可
const chapters = [
    {
        id: 'ch1',
        title: '绪论：工程经济基本概念与研究对象',
        classroom: ['1a.pdf','1b.pdf','1c.pdf'],  // 课堂汇报PPT文件名列表，例如: ['第1章-课堂汇报.pdf']
        homework: ['1.pdf']     // 课后作业PPT文件名列表
    },
    {
        id: 'ch2',
        title: '资金的时间价值',
        classroom: ['2a.pdf','2b.pdf','21c.pdf','2d.pdf','2ex.pdf'],
        homework: ['2.pdf']
    },
    {
        id: 'ch3',
        title: '等值计算方法',
        classroom: [],
        homework: []
    },
    {
        id: 'ch4',
        title: '工程经济评价基本指标与方法',
        classroom: [],
        homework: []
    },
    {
        id: 'ch5',
        title: '工程方案经济比较与选择',
        classroom: [],
        homework: []
    },
    {
        id: 'ch6',
        title: '不确定性与风险分析',
        classroom: [],
        homework: []
    },
    {
        id: 'ch7',
        title: '价值工程原理与应用',
        classroom: [],
        homework: []
    },
    {
        id: 'ch8',
        title: '工程项目可行性研究与经济评价',
        classroom: [],
        homework: []
    },
    {
        id: 'ch9',
        title: '设备更新的经济分析',
        classroom: [],
        homework: []
    },
    {
        id: 'ch10',
        title: '课程大论文',
        classroom: [],
        homework: []
    }
];


// ============================================
// 📄 论文与报告数据配置
// ============================================
// ⚠️ 使用说明：
// 1. 将PDF文件放入 files/pdfs/ 文件夹
// 2. 在下方数组中添加文件信息
// 3. category可选值: thesis(课程小论文), analysis(内容分析与摘要), ppt(汇报PPT资料)
const papers = [
    // 示例数据（请替换为你的真实数据）：
    // {
    //     title: '资金时间价值在工程项目决策中的应用',
    //     author: '同学A',
    //     date: '2025-10-15',
    //     category: 'thesis',
    //     file: 'files/pdfs/论文1-资金时间价值应用.pdf'
    // },
    // {
    //     title: '某住宅项目可行性研究报告摘要',
    //     author: '同学B',
    //     date: '2025-11-20',
    //     category: 'analysis',
    //     file: 'files/pdfs/摘要-住宅项目可行性.pdf'
    // },
    // {
    //     title: '第5章-价值工程-课堂汇报PPT',
    //     author: '同学C',
    //     date: '2025-12-05',
    //     category: 'ppt',
    //     file: 'files/pdfs/PPT-价值工程汇报.pdf'
    // }
];


// ============================================
// 全局变量
// ============================================
let currentPdfDoc = null;       // 当前加载的PDF文档对象
let currentPageNum = 1;         // 当前页码
let currentScale = 1.2;         // 当前缩放比例
let totalPageCount = 0;         // 总页数

let modalPdfDoc = null;         // 弹窗中的PDF文档对象
let modalPageNum = 1;           // 弹窗当前页码
let modalScale = 1.5;           // 弹窗缩放比例

let currentAiTab = 'knowledge'; // 当前AI功能标签
let currentPaperFile = '';      // 当前查看的论文文件路径
let chatHistory = [];           // AI聊天历史记录

// 设置PDF.js的worker路径
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';


// ============================================
// 页面加载完成后初始化
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    renderChapterList();
    renderPapersList();
    renderComments();
    initNavbarScroll();
    initNavHighlight();
});


// ============================================
// 导航栏功能
// ============================================

function scrollToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
    }
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const btn = document.querySelector('.nav-menu-btn');
    menu.classList.toggle('open');
    btn.classList.toggle('active');
}

function initNavbarScroll() {
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function initNavHighlight() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom > 100) {
                current = section.id;
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}


// ============================================
// 模块2: PPT预览功能
// ============================================

function renderChapterList() {
    const list = document.getElementById('chapterList');
    if (!list) return;
    
    list.innerHTML = chapters.map((ch, idx) => `
        <div>
            <button class="chapter-btn" onclick="toggleChapter('${ch.id}', this)">
                <span class="ch-num">${idx + 1}</span>
                <span>${ch.title}</span>
            </button>
            <div class="ppt-sub-list" id="sub-${ch.id}">
                <div style="padding: 4px 10px; font-size: 0.78em; color: rgba(255,255,255,0.4); margin-top: 2px;">📂 课堂汇报</div>
                ${ch.classroom.length > 0 
                    ? ch.classroom.map((f) => `
                        <button class="sub-file-btn" onclick="loadPptPdf('files/ppts/${f}', this, '${f}')">
                            📑 ${f}
                        </button>
                    `).join('')
                    : '<span class="no-file-hint">暂无文件</span>'
                }
                <div style="padding: 4px 10px; font-size: 0.78em; color: rgba(255,255,255,0.4); margin-top: 6px;">📝 课后作业</div>
                ${ch.homework.length > 0 
                    ? ch.homework.map((f) => `
                        <button class="sub-file-btn" onclick="loadPptPdf('files/ppts/${f}', this, '${f}')">
                            📑 ${f}
                        </button>
                    `).join('')
                    : '<span class="no-file-hint">暂无文件</span>'
                }
            </div>
        </div>
    `).join('');
}

function toggleChapter(chId, btn) {
    const subList = document.getElementById('sub-' + chId);
    const isOpen = subList.classList.contains('show');
    
    document.querySelectorAll('.ppt-sub-list').forEach(el => el.classList.remove('show'));
    document.querySelectorAll('.chapter-btn').forEach(el => el.classList.remove('active'));
    
    if (!isOpen) {
        subList.classList.add('show');
        btn.classList.add('active');
    }
}

async function loadPptPdf(filePath, btn, fileName) {
    document.querySelectorAll('.sub-file-btn').forEach(el => el.classList.remove('active'));
    if (btn) btn.classList.add('active');
    
    document.getElementById('pptToolbar').style.display = 'flex';
    document.getElementById('pptPlaceholder').style.display = 'none';
    document.getElementById('pdfViewerWrapper').style.display = 'flex';
    document.getElementById('pptFileName').textContent = fileName;
    
    try {
        const loadingTask = pdfjsLib.getDocument(filePath);
        currentPdfDoc = await loadingTask.promise;
        totalPageCount = currentPdfDoc.numPages;
        currentPageNum = 1;
        currentScale = 1.2;
        
        await renderPptPage(currentPageNum);
        updatePageInfo();
    } catch (error) {
        console.error('加载PDF失败:', error);
        alert('加载文件失败：' + error.message + '\n\n请确认文件已放入正确路径且网站已部署到服务器上。');
    }
}

async function renderPptPage(pageNum) {
    if (!currentPdfDoc) return;
    
    const page = await currentPdfDoc.getPage(pageNum);
    const canvas = document.getElementById('pdfCanvas');
    const ctx = canvas.getContext('2d');
    
    const viewport = page.getViewport({ scale: currentScale });
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    
    await page.render({
        canvasContext: ctx,
        viewport: viewport
    }).promise;
    
    updatePageInfo();
}

function prevPage() {
    if (currentPageNum > 1) {
        currentPageNum--;
        renderPptPage(currentPageNum);
    }
}

function nextPage() {
    if (currentPageNum < totalPageCount) {
        currentPageNum++;
        renderPptPage(currentPageNum);
    }
}

function zoomIn() {
    if (currentScale < 3) {
        currentScale += 0.2;
        renderPptPage(currentPageNum);
    }
}

function zoomOut() {
    if (currentScale > 0.5) {
        currentScale -= 0.2;
        renderPptPage(currentPageNum);
    }
}

function toggleFullscreen() {
    const wrapper = document.getElementById('pdfViewerWrapper');
    if (!document.fullscreenElement) {
        wrapper.requestFullscreen().catch(err => {
            console.log('全屏请求被拒绝:', err);
        });
    } else {
        document.exitFullscreen();
    }
}

function updatePageInfo() {
    document.getElementById('pageInfo').textContent = `${currentPageNum} / ${totalPageCount}`;
}

// 键盘翻页
document.addEventListener('keydown', function(e) {
    if (document.getElementById('pdfModal').style.display !== 'none') {
        if (e.key === 'ArrowLeft') prevPdfPage();
        if (e.key === 'ArrowRight') nextPdfPage();
        return;
    }
    if (currentPdfDoc) {
        if (e.key === 'ArrowLeft') prevPage();
        if (e.key === 'ArrowRight') nextPage();
    }
});


// ============================================
// 模块3: 论文PDF阅读功能
// ============================================

const categoryNames = {
    'thesis': '课程小论文',
    'analysis': '内容分析与摘要',
    'ppt': '汇报PPT资料'
};

function renderPapersList(filteredPapers) {
    const grid = document.getElementById('papersGrid');
    if (!grid) return;
    
    const dataToRender = filteredPapers || papers;
    
    if (dataToRender.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-gray);">
                <div style="font-size: 3em; margin-bottom: 12px;">📭</div>
                <p style="font-size: 1.1em;">暂无资料</p>
                <p style="font-size: 0.9em; margin-top: 6px;">请在 script.js 的 papers 数组中添加文件信息</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = dataToRender.map((paper) => `
        <div class="paper-card" onclick="openPdfModal('${paper.file}', '${paper.title}')">
            <div class="paper-card-header">
                <span class="paper-category-tag tag-${paper.category}">${categoryNames[paper.category] || paper.category}</span>
            </div>
            <div class="paper-title">${paper.title}</div>
            <div class="paper-meta">
                <span>👤 ${paper.author}</span>
                <span>📅 ${paper.date}</span>
            </div>
            <div class="paper-actions">
                <button class="paper-action-btn primary-btn" onclick="event.stopPropagation(); openPdfModal('${paper.file}', '${paper.title}')">📖 在线阅读</button>
                <button class="paper-action-btn" onclick="event.stopPropagation(); downloadFile('${paper.file}')">📥 下载</button>
            </div>
        </div>
    `).join('');
}

function filterPapers() {
    const keyword = document.getElementById('paperSearch').value.toLowerCase().trim();
    if (!keyword) {
        renderPapersList();
        return;
    }
    const filtered = papers.filter(p => 
        p.title.toLowerCase().includes(keyword) || 
        p.author.toLowerCase().includes(keyword)
    );
    renderPapersList(filtered);
}

function filterByCategory(category, btn) {
    document.querySelectorAll('.paper-tabs .tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    
    if (category === 'all') {
        renderPapersList();
    } else {
        renderPapersList(papers.filter(p => p.category === category));
    }
}

async function openPdfModal(filePath, title) {
    currentPaperFile = filePath;
    
    const modal = document.getElementById('pdfModal');
    modal.style.display = 'flex';
    document.getElementById('pdfModalTitle').textContent = title || '文档预览';
    document.body.style.overflow = 'hidden';
    
    try {
        const loadingTask = pdfjsLib.getDocument(filePath);
        modalPdfDoc = await loadingTask.promise;
        modalPageNum = 1;
        modalScale = 1.5;
        
        await renderModalPage(modalPageNum);
    } catch (error) {
        console.error('加载PDF失败:', error);
        alert('加载文件失败：' + error.message);
        closePdfModal();
    }
}

async function renderModalPage(pageNum) {
    if (!modalPdfDoc) return;
    
    const page = await modalPdfDoc.getPage(pageNum);
    const canvas = document.getElementById('pdfModalCanvas');
    const ctx = canvas.getContext('2d');
    
    const viewport = page.getViewport({ scale: modalScale });
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    
    await page.render({
        canvasContext: ctx,
        viewport: viewport
    }).promise;
    
    document.getElementById('pdfPageInfo').textContent = `${modalPageNum} / ${modalPdfDoc.numPages}`;
}

function prevPdfPage() {
    if (modalPdfDoc && modalPageNum > 1) {
        modalPageNum--;
        renderModalPage(modalPageNum);
    }
}

function nextPdfPage() {
    if (modalPdfDoc && modalPageNum < modalPdfDoc.numPages) {
        modalPageNum++;
        renderModalPage(modalPageNum);
    }
}

function closePdfModal() {
    document.getElementById('pdfModal').style.display = 'none';
    document.body.style.overflow = '';
    modalPdfDoc = null;
    modalPageNum = 1;
}

function downloadFile(filePath) {
    const link = document.createElement('a');
    link.href = filePath;
    link.download = filePath.split('/').pop();
    link.click();
}

document.addEventListener('click', function(e) {
    if (e.target.id === 'pdfModal') {
        closePdfModal();
    }
});


// ============================================
// 模块4: AI学习功能
// ============================================

function switchResource(panelId, btn) {
    document.querySelectorAll('.res-tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    
    document.querySelectorAll('.resource-panel').forEach(p => p.classList.remove('active'));
    const panel = document.getElementById('panel-' + panelId);
    if (panel) panel.classList.add('active');
}

function switchAiTab(tabId) {
    currentAiTab = tabId;
    
    document.querySelectorAll('.ai-card').forEach(c => c.classList.remove('active'));
    event.currentTarget.classList.add('active');
    
    document.querySelectorAll('.ai-panel').forEach(p => p.classList.remove('active'));
    const panel = document.getElementById('ai-' + tabId);
    if (panel) panel.classList.add('active');
}

async function sendAiRequest(type) {
    let inputId, userMessage, systemMessage;
    
    switch (type) {
        case 'knowledge':
            inputId = 'knowledgeInput';
            userMessage = document.getElementById(inputId).value.trim();
            systemMessage = '请帮我梳理以下工程经济学知识点，包括：核心概念、重要公式、逻辑框架、记忆方法、实际应用场景。\n\n' + userMessage;
            break;
        case 'expand':
            inputId = 'expandInput';
            userMessage = document.getElementById(inputId).value.trim();
            systemMessage = '请帮我查找与以下内容相关的工程经济实际应用案例，包括：真实工程项目案例、行业应用实例、生活化场景、政策相关资料。\n\n' + userMessage;
            break;
    }
    
    if (!userMessage) {
        alert('请先输入内容');
        return;
    }
    
    if (!AI_CONFIG.apiKey) {
        showApiKeyWarning();
        return;
    }
    
    const responseArea = document.getElementById('aiResponse');
    const responseContent = document.getElementById('aiResponseContent');
    responseArea.style.display = 'block';
    responseContent.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div> AI正在思考中...';
    
    document.querySelector('.ai-send-btn').disabled = true;
    
    try {
        const messages = [
            { role: 'system', content: AI_CONFIG.systemPrompt },
            { role: 'user', content: systemMessage }
        ];
        
        const result = await callAiApi(messages);
        responseContent.innerHTML = marked.parse(result);
        responseContent.querySelectorAll('pre code').forEach(block => {
            hljs.highlightElement(block);
        });
    } catch (error) {
        responseContent.innerHTML = `<p style="color: var(--accent);">❌ 请求失败: ${error.message}</p>
            <p>请检查API Key是否正确，以及网络连接是否正常。</p>`;
    }
    
    document.querySelector('.ai-send-btn').disabled = false;
}

async function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    if (!message) return;
    
    if (!AI_CONFIG.apiKey) {
        showApiKeyWarning();
        return;
    }
    
    const chatArea = document.getElementById('chatMessages');
    chatArea.innerHTML += `
        <div class="chat-msg user">
            <span class="msg-avatar">👤</span>
            <div class="msg-bubble">${escapeHtml(message)}</div>
        </div>
    `;
    
    chatHistory.push({ role: 'user', content: message });
    
    input.value = '';
    
    const loadingId = 'loading-' + Date.now();
    chatArea.innerHTML += `
        <div class="chat-msg ai" id="${loadingId}">
            <span class="msg-avatar">🤖</span>
            <div class="msg-bubble">
                <div class="typing-indicator"><span></span><span></span><span></span></div>
            </div>
        </div>
    `;
    
    chatArea.scrollTop = chatArea.scrollHeight;
    
    try {
        const messages = [
            { role: 'system', content: AI_CONFIG.systemPrompt },
            ...chatHistory.slice(-10)
        ];
        
        const result = await callAiApi(messages);
        
        document.getElementById(loadingId)?.remove();
        
        chatArea.innerHTML += `
            <div class="chat-msg ai">
                <span class="msg-avatar">🤖</span>
                <div class="msg-bubble">${marked.parse(result)}</div>
            </div>
        `;
        
        chatHistory.push({ role: 'assistant', content: result });
    } catch (error) {
        document.getElementById(loadingId)?.remove();
        chatArea.innerHTML += `
            <div class="chat-msg ai">
                <span class="msg-avatar">🤖</span>
                <div class="msg-bubble" style="color: var(--accent);">❌ 请求失败: ${error.message}</div>
            </div>
        `;
    }
    
    chatArea.scrollTop = chatArea.scrollHeight;
}

async function callAiApi(messages) {
    const response = await fetch(AI_CONFIG.apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${AI_CONFIG.apiKey}`
        },
        body: JSON.stringify({
            model: AI_CONFIG.model,
            messages: messages,
            temperature: 0.7,
            max_tokens: 2048
        })
    });
    
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `HTTP ${response.status}: 请求失败`);
    }
    
    const data = await response.json();
    return data.choices[0].message.content;
}

function clearAiResponse() {
    document.getElementById('aiResponse').style.display = 'none';
    document.getElementById('aiResponseContent').innerHTML = '';
}

function showApiKeyWarning() {
    alert('⚠️ AI功能尚未配置\n\n请按照以下步骤配置：\n1. 访问 https://open.bigmodel.cn/ 注册智谱AI账号\n2. 获取免费的API Key\n3. 打开 script.js 文件\n4. 找到 AI_CONFIG.apiKey 并粘贴你的Key\n5. 保存文件并重新部署网站\n\n提示：新用户通常会获得免费token额度！');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}


// ============================================
// 模块5: 留言系统（本地存储版）
// ============================================

const COMMENTS_KEY = 'eng_econ_comments';

function submitComment() {
    const name = document.getElementById('commentName').value.trim() || '匿名同学';
    const target = document.getElementById('commentTarget').value;
    const content = document.getElementById('commentContent').value.trim();
    
    if (!content) {
        alert('请输入留言内容');
        return;
    }
    
    const comments = JSON.parse(localStorage.getItem(COMMENTS_KEY) || '[]');
    
    comments.unshift({
        id: Date.now(),
        name: name,
        target: target,
        content: content,
        time: new Date().toLocaleString('zh-CN')
    });
    
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));
    
    document.getElementById('commentName').value = '';
    document.getElementById('commentContent').value = '';
    
    renderComments();
}

function renderComments() {
    const list = document.getElementById('commentsList');
    if (!list) return;
    
    const comments = JSON.parse(localStorage.getItem(COMMENTS_KEY) || '[]');
    
    if (comments.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: var(--text-gray); padding: 20px;">暂无留言，来发表第一条留言吧！</p>';
        return;
    }
    
    const targetNames = {
        'general': '综合讨论',
        'chapter1': '第1章',
        'chapter2': '第2章',
        'chapter3': '第3章',
        'chapter4': '第4章',
        'chapter5': '第5章',
        'chapter6': '第6章',
        'chapter7': '第7章',
        'chapter8': '第8章',
        'chapter9': '第9章',
        'chapter10': '第10章'
    };
    
    list.innerHTML = comments.map(c => `
        <div class="comment-item">
            <div class="comment-header">
                <div>
                    <span class="comment-author">${escapeHtml(c.name)}</span>
                    <span class="comment-target-tag">${targetNames[c.target] || c.target}</span>
                </div>
                <span class="comment-time">${c.time}</span>
            </div>
            <div class="comment-body">${escapeHtml(c.content)}</div>
        </div>
    `).join('');
}
