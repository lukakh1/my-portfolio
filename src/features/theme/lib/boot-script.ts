/**
 * The pre-paint boot script, inlined as the first child of <body> by the root
 * layout (a server component). Three independent steps, each in its own
 * try/catch so a blocked localStorage can never stop the font gate:
 *
 *  1. Theme: stored choice if it is "light" or "dark", else the OS scheme.
 *     Written to html[data-theme] — an attribute React never manages, so
 *     hydration leaves it alone (<html> carries suppressHydrationWarning).
 *  2. html[data-js]: CSS may now use hidden-before-reveal states.
 *  3. Font gate: html[data-fonts="loading"] until the display faces used by
 *     the hero lockup are ready (or 1.2s pass), so the name never paints in a
 *     fallback face. "ready" is set a frame later so the hero entrance has a
 *     "before" style to transition from.
 */
export function bootScript(fonts: string[], text: string): string {
  const F = JSON.stringify(fonts);
  const T = JSON.stringify(text);
  return (
    "(function(){var d=document.documentElement;" +
    "try{var s=null;try{s=localStorage.getItem('theme')}catch(_){}" +
    "var t=(s==='light'||s==='dark')?s:((window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light');" +
    "d.setAttribute('data-theme',t)}catch(_){}" +
    "try{d.setAttribute('data-js','')}catch(_){}" +
    "try{d.setAttribute('data-fonts','loading');var k=0;" +
    "function go(){d.setAttribute('data-fonts','ready')}" +
    "function r(){if(k)return;k=1;if(document.hidden||!window.requestAnimationFrame){go();return}" +
    "requestAnimationFrame(function(){requestAnimationFrame(go)});setTimeout(go,300)}" +
    `if(document.fonts&&document.fonts.load){Promise.all(${F}.map(function(f){return document.fonts.load(f,${T})})).then(r,r);setTimeout(r,1200)}else{r()}` +
    "}catch(_){d.setAttribute('data-fonts','ready')}})();"
  );
}
