export type Language = 'en' | 'zh';

export const translations = {
  en: {
    // Common
    app_title: "AI Novel Creator",
    app_desc: "AI-Powered Studio",
    loading: "Loading...",
    save: "Save",
    saved: "Saved",
    cancel: "Cancel",
    delete: "Delete",
    Untitled: "Untitled",
    
    // Sidebar
    dashboard: "Dashboard",
    editor: "Editor",
    characters: "Characters",
    world_info: "World Info",
    settings: "Settings",
    chapters: "CHAPTERS",
    new_chapter: "New Chapter",
    no_chapters: "No chapters yet",
    return_dashboard: "Return to Dashboard",

    // Dashboard
    welcome_title: "Welcome to AI Novel Creator",
    welcome_desc: "Local-first design protecting your creativity and privacy. All data is stored in your browser.",
    create_project: "Create New Project",
    my_projects: "My Projects",
    no_projects: "No projects yet.",
    view_all: "View all projects",
    
    // AI Card
    ai_assistant: "AI Writing Assistant",
    smart_continue: "Smart Continue",
    smart_continue_desc: "Based on your style and plot, AI can write the next paragraph automatically.",
    try_editor: "Try in Editor",
    style_mimic: "Style Mimic",
    style_mimic_desc: "Learns your writing style to generate consistent content.",
    configure: "Configure",
    
    // Quick Start
    quick_start: "Quick Start",
    from_outline: "From Outline",
    from_outline_desc: "Build the story structure first",
    from_characters: "From Characters",
    from_characters_desc: "Create rich character profiles",
    get_inspired: "Get Inspired",
    get_inspired_desc: "Let AI spark your creativity",

    // Tips
    usage_tips: "Usage Tips",
    tip_local: "All data is stored locally in your browser. Please backup important projects regularly.",
    tip_network: "AI features require network connection and valid configuration.",
    tip_save: "Use Ctrl+S to save manually, though autosave is enabled.",

    // Editor
    chapter_title_placeholder: "Chapter Title",
    start_writing: "Start writing your story...",
    ai_copilot: "AI Copilot",
    continue_story: "Continue Story",
    rephrase: "Rephrase",
    ai_prompt_placeholder: "Ask AI to describe a scene, dialogue, or detail...",
    insert: "Insert",
    discard: "Discard",
    ai_suggestion: "AI SUGGESTION",
    
    // Settings
    settings_desc: "API Keys and other preferences will be configured here.",
    
    // Other
    genre: "Genre",
    created: "Created",
    updated: "Updated",
    
    // HelloWorld
    react_loaded: "React Loaded",
    react_loaded_desc: "Frontend framework running",
    vite_server: "Vite Dev Server",
    vite_server_desc: "Hot Reload Enabled",
    tailwind_css: "Tailwind CSS",
    tailwind_css_desc: "Style system configured",
    next_step: "Next: Configure IndexedDB and AI Integration",
    start_next: "Start Next Step",
    success_start: "Local-first novel writing tool successfully started!",
  },
  zh: {
    // Common
    app_title: "小说智造",
    app_desc: "AI 驱动的创作工坊",
    loading: "加载中...",
    save: "保存",
    saved: "已保存",
    cancel: "取消",
    delete: "删除",
    Untitled: "无标题",

    // Sidebar
    dashboard: "工作台",
    editor: "编辑器",
    characters: "角色管理",
    world_info: "世界观",
    settings: "设置",
    chapters: "章节列表",
    new_chapter: "新建章节",
    no_chapters: "暂无章节",
    return_dashboard: "返回工作台",

    // Dashboard
    welcome_title: "欢迎使用 小说智造",
    welcome_desc: "本地优先设计，保护您的创意与隐私。所有数据均存储在您的浏览器中。",
    create_project: "创建新项目",
    my_projects: "我的项目",
    no_projects: "暂无项目",
    view_all: "查看全部",

    // AI Card
    ai_assistant: "AI 写作助手",
    smart_continue: "智能续写",
    smart_continue_desc: "根据您的风格和剧情，AI 自动撰写下一段落。",
    try_editor: "在编辑器中尝试",
    style_mimic: "风格模仿",
    style_mimic_desc: "学习您的写作风格，生成连贯的内容。",
    configure: "去配置",

    // Quick Start
    quick_start: "快速开始",
    from_outline: "从大纲开始",
    from_outline_desc: "先构建故事结构",
    from_characters: "从角色开始",
    from_characters_desc: "创建丰富的角色档案",
    get_inspired: "获取灵感",
    get_inspired_desc: "让 AI 点燃您的创意火花",

    // Tips
    usage_tips: "使用贴士",
    tip_local: "所有数据存储在本地浏览器中。请定期备份重要项目。",
    tip_network: "AI 功能需要网络连接和有效的 API 配置。",
    tip_save: "支持自动保存，也可以使用 Ctrl+S 手动保存。",

    // Editor
    chapter_title_placeholder: "输入章节标题",
    start_writing: "开始创作您的故事...",
    ai_copilot: "AI 副驾驶",
    continue_story: "故事续写",
    rephrase: "润色/改写",
    ai_prompt_placeholder: "让 AI 描述一个场景、对话或细节...",
    insert: "插入",
    discard: "放弃",
    ai_suggestion: "AI 建议",

    // Settings
    settings_desc: "在此处配置 API 密钥和其他首选项。",

    // Other
    genre: "类型",
    created: "创建于",
    updated: "更新于",

    // HelloWorld
    react_loaded: "React 已加载",
    react_loaded_desc: "前端框架运行中",
    vite_server: "Vite 开发服务",
    vite_server_desc: "热重载已启用",
    tailwind_css: "Tailwind CSS",
    tailwind_css_desc: "样式系统已配置",
    next_step: "下一步：配置 IndexedDB 和 AI 集成",
    start_next: "开始下一步",
    success_start: "本地优先的小说创作工具启动成功！",
  }
};