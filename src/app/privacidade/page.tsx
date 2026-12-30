import type { Metadata } from 'next';
import { PaginaDeTexto } from '../../components/PaginaDeTexto.tsx';
import { site } from '../../config/site.ts';
import { texto } from '../../lib/pendencias.ts';

export const metadata: Metadata = { title: `Privacidade | ${site.nome}` };

export default function Privacidade() {
  return (
    <PaginaDeTexto titulo="Privacidade">
      <p>Última atualização: {texto(site.publicadoEm)}.</p>
      <p>
        Responsável: {texto(site.responsavel)}
        {site.documento && `, ${site.documento}`}
        {site.cidade && `, ${site.cidade}`}. Contato: {texto(site.email)}.
      </p>
      <p>
        <strong>O botão:</strong> ele abre o seu aplicativo de e-mail com uma mensagem pronta, que inclui a opção que
        você marcou. Nada chega a nós antes de você tocar em enviar. Se enviar, recebemos seu endereço de e-mail, seu
        nome, a mensagem e o que mais você escrever.
      </p>
      <p>
        <strong>Para quê:</strong> responder, entender como o seu escritório avisa os clientes e conversar sobre a{' '}
        {site.nome}. Base: procedimentos a seu pedido antes de um contrato e nosso legítimo interesse (LGPD, art. 7, V
        e IX).
      </p>
      <p>
        <strong>Quem mais trata:</strong> o Google, que fornece o nosso e-mail, pela política dele, e a Cloudflare, que hospeda a página e
        registra dados de acesso (endereço IP, data e navegador) para entregar e proteger o site. Essas empresas podem
        tratar dados fora do Brasil.
      </p>
      <p>
        <strong>Esta página não usa cookies de publicidade nem de medição.</strong>
      </p>
      <p>
        <strong>Guarda:</strong> o e-mail fica por até 12 meses se não virar contrato, ou até você pedir para apagar.
      </p>
      <p>
        <strong>Seus direitos:</strong> pedir acesso, correção, exclusão ou oposição pelo e-mail acima (LGPD, art. 18).
        Você também pode reclamar à ANPD.
      </p>
    </PaginaDeTexto>
  );
}
