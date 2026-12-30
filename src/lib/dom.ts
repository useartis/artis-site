export function um<T extends Element = HTMLElement>(seletor: string, base: ParentNode = document): T {
  const el = base.querySelector<T>(seletor);
  if (!el) throw new Error(`Falta "${seletor}" na página.`);
  return el;
}

export const todos = <T extends Element = HTMLElement>(seletor: string, base: ParentNode = document) => [
  ...base.querySelectorAll<T>(seletor),
];

export const calma = () => !document.documentElement.classList.contains('anima');
