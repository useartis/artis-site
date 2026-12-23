import type { ReactNode } from 'react';
import { SetaDireita } from './icones.tsx';

type Props = {
  children: ReactNode;
  tom?: 'escuro' | 'claro';
  icone?: ReactNode;
  className?: string;
} & (
  | { tipo: 'link'; href: string; externo?: boolean }
  | { tipo: 'desenho' }
);

export function Botao(props: Props) {
  const { children, tom = 'escuro', icone, className } = props;
  const classes = ['botao', `botao-${tom}`, className].filter(Boolean).join(' ');
  const miolo = (
    <>
      <span className="botao-pilula">{children}</span>
      <span className="botao-trilho" aria-hidden="true">
        <span className="botao-bola">{icone ?? <SetaDireita />}</span>
      </span>
    </>
  );
  if (props.tipo === 'desenho') return <span className={`${classes} botao-desenho`}>{miolo}</span>;
  return (
    <a className={classes} href={props.href} {...(props.externo ? { target: '_blank', rel: 'noopener' } : {})}>
      {miolo}
    </a>
  );
}
