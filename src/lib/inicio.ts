// Vai dentro do <head>, antes de pintar. Sem ele (sem JavaScript) a página é corrida e todo o texto aparece;
// "anima" só entra quando a pessoa não pediu menos movimento.
export const inicio =
  "var h=document.documentElement;h.classList.add('js');if(!matchMedia('(prefers-reduced-motion:reduce)').matches)h.classList.add('anima');" +
  // se o código não chegar, a página volta a ser a corrida
  "addEventListener('error',function(e){if(e.target&&e.target.tagName==='SCRIPT')h.classList.remove('js','anima')},true)";
