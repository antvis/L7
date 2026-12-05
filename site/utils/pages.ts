import { branch, copy, type Locale } from '../content';

export function blog(locale: Locale): string {
  const t = copy[locale];
  return `<main id="main" class="listing container">
    <h1>${t.pages.blog}</h1>
    <p class="page-intro">${t.blogIntro}</p>
    <article class="post" id="v3">
      <h2>${t.release}</h2>
      <p>${t.releaseNote}</p>
      <a class="text-link" href="${branch}">${t.browseSource} <span aria-hidden="true">↗</span></a>
    </article>
  </main>`;
}
