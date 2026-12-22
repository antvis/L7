const c=["documentation","api","skill","examples","blog"],v="https://github.com/antvis/L7",h={zh:{pages:{home:"首页",documentation:"文档",api:"API",skill:"Skill",examples:"示例",blog:"博客"},skip:"跳转到主要内容",mainNav:"主导航",menu:"导航菜单"},en:{pages:{home:"Home",documentation:"Documentation",api:"API",skill:"Skill",examples:"Examples",blog:"Blog"},skip:"Skip to main content",mainNav:"Main navigation",menu:"Navigation menu"}};function s(a,e="home"){const n=a==="zh"?"/zh/":"/";return e==="skill"?n+"documentation/skill/":e==="api"?n+"documentation/advanced/api/":e==="home"?n:n+e+"/"}function p(a){return`<a class="brand" href="${s(a)}" aria-label="L7 · ${h[a].pages.home}">
    <img src="/antv.svg" width="38" height="34" alt="" />
    <span>L7</span>
  </a>`}function g(a,e,{subpath:n="",mainId:d="main"}={}){const i=h[a],r=a==="zh"?"en":"zh",o=r==="en"?"Switch to English":"切换到中文",u=s(a,e)+n,m=c.find(t=>s(a,t)===u)??e,l=c.map(t=>`<a href="${s(a,t)}"${t===m?' aria-current="page"':""}>${i.pages[t]}</a>`).join("");return`<a class="skip-link" href="#${d}">${i.skip}</a>
    <header class="site-header">
      <div class="header-inner">
        ${p(a)}
        <nav class="desktop-nav" aria-label="${i.mainNav}">${l}</nav>
        <div class="header-actions">
          <a class="header-icon" href="${s(r,e)}${n}" lang="${r==="zh"?"zh-CN":"en"}" hreflang="${r}" aria-label="${o}" title="${o}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <ellipse cx="12" cy="12" rx="4" ry="9" />
              <path d="M3 12h18" />
            </svg>
          </a>
          <a class="header-icon" href="${v}" aria-label="L7 on GitHub" title="GitHub">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.59 9.59 0 0 1 5.01 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10Z" />
            </svg>
          </a>
          <details class="mobile-nav">
            <summary aria-label="${i.menu}"><span aria-hidden="true"></span></summary>
            <nav aria-label="${i.mainNav}">${l}</nav>
          </details>
          <a class="header-version" href="https://l7-2.x.antv.vision/" target="_blank" rel="noopener">L7 2.x</a>
        </div>
      </div>
    </header>`}function f(){const a=document.querySelector(".site-header .mobile-nav");a instanceof HTMLDetailsElement&&(a.addEventListener("click",e=>{e.target instanceof Element&&e.target.closest("a")&&(a.open=!1)}),a.addEventListener("keydown",e=>{e.key==="Escape"&&a.open&&(a.open=!1,a.querySelector("summary")?.focus())}))}export{g as a,p as b,v as g,s as h,f as i,h as n};
