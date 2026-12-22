// @ts-check

/** @typedef {'en' | 'zh'} Locale */
export const pages = /** @type {const} */ (['documentation', 'api', 'skill', 'examples', 'blog']);
/** @typedef {'home' | (typeof pages)[number]} Page */
export const github = 'https://github.com/antvis/L7';

export const navigation = {
  zh: {
    pages: { home: '首页', documentation: '文档', api: 'API', skill: 'Skill', examples: '示例', blog: '博客' },
    skip: '跳转到主要内容',
    mainNav: '主导航',
    menu: '导航菜单',
  },
  en: {
    pages: { home: 'Home', documentation: 'Documentation', api: 'API', skill: 'Skill', examples: 'Examples', blog: 'Blog' },
    skip: 'Skip to main content',
    mainNav: 'Main navigation',
    menu: 'Navigation menu',
  },
};
