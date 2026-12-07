(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const r of t.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function i(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function s(e){if(e.ep)return;e.ep=!0;const t=i(e);fetch(e.href,t)}})();const h=["documentation","api","examples","blog"],u="https://github.com/antvis/L7",d={zh:{pages:{home:"首页",documentation:"文档",api:"API",examples:"示例",blog:"博客"},skip:"跳转到主要内容",mainNav:"主导航",menu:"导航菜单"},en:{pages:{home:"Home",documentation:"Documentation",api:"API",examples:"Examples",blog:"Blog"},skip:"Skip to main content",mainNav:"Main navigation",menu:"Navigation menu"}};function c(a,n="home"){const i=a==="zh"?"/zh/":"/";return n==="home"?i:i+n+"/"}function m(a){return`<a class="brand" href="${c(a)}" aria-label="L7 · ${d[a].pages.home}">
    <img src="/antv.svg" width="38" height="34" alt="" />
    <span>L7</span>
  </a>`}function p(a,n,{subpath:i="",mainId:s="main"}={}){const e=d[a],t=a==="zh"?"en":"zh",r=t==="en"?"Switch to English":"切换到中文",l=h.map(o=>`<a href="${c(a,o)}"${o===n?' aria-current="page"':""}>${e.pages[o]}</a>`).join("");return`<a class="skip-link" href="#${s}">${e.skip}</a>
    <header class="site-header">
      <div class="header-inner">
        ${m(a)}
        <nav class="desktop-nav" aria-label="${e.mainNav}">${l}</nav>
        <div class="header-actions">
          <a class="header-icon" href="${c(t,n)}${i}" lang="${t==="zh"?"zh-CN":"en"}" hreflang="${t}" aria-label="${r}" title="${r}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <ellipse cx="12" cy="12" rx="4" ry="9" />
              <path d="M3 12h18" />
            </svg>
          </a>
          <a class="header-icon" href="${u}" aria-label="L7 on GitHub" title="GitHub">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.59 9.59 0 0 1 5.01 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10Z" />
            </svg>
          </a>
          <details class="mobile-nav">
            <summary aria-label="${e.menu}"><span aria-hidden="true"></span></summary>
            <nav aria-label="${e.mainNav}">${l}</nav>
          </details>
          <a class="header-version" href="https://l7-2.x.antv.vision/" target="_blank" rel="noopener">L7 2.x</a>
        </div>
      </div>
    </header>`}function f(){const a=document.querySelector(".site-header .mobile-nav");a instanceof HTMLDetailsElement&&(a.addEventListener("click",n=>{n.target instanceof Element&&n.target.closest("a")&&(a.open=!1)}),a.addEventListener("keydown",n=>{n.key==="Escape"&&a.open&&(a.open=!1,a.querySelector("summary")?.focus())}))}export{p as a,m as b,u as g,c as h,f as i,d as n};
