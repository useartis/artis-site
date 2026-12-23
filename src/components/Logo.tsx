import { site } from '../config/site.ts';

export function Logo({ className }: { className?: string }) {
  return <span className={className ? `logo ${className}` : 'logo'}>{site.nome}</span>;
}
