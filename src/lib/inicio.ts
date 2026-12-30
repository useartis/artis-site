// Vai dentro do <head>, antes de pintar. Sem ele (sem JavaScript) a página é corrida e todo o texto aparece;
// "anima" só entra quando a pessoa não pediu menos movimento.
export const inicio =
  "var h=document.documentElement;h.classList.add('js');if(!matchMedia('(prefers-reduced-motion:reduce)').matches)h.classList.add('anima')";
