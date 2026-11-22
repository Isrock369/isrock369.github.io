// Local symbols live in index.html and work from disk without network requests.
export function icon(name, extraClass = '') {
 return `<svg class="icon ${extraClass}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="#icon-${name}"/></svg>`;
}
export const projectIcons = {'miu-connect':'cpu','f1-history':'phone','f1-prediction':'chart','brantas':'water'};
