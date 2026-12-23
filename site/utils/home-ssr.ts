import { type Locale } from '../content';
import { header } from './header.mjs';
import { footer } from './shell';
import { home } from './home';

export function renderHome(locale: Locale): string {
  return header(locale, 'home') + home(locale) + footer(locale, 'home');
}
