import type { Metadata } from 'next';
import Link from 'next/link';
import { PaginaDeTexto } from '../../components/PaginaDeTexto.tsx';
import { site } from '../../config/site.ts';
import { texto } from '../../lib/pendencias.ts';

export const metadata: Metadata = { title: `Termos de uso | ${site.nome}` };

export default function Termos() {
  return (
    <PaginaDeTexto titulo="Termos de uso">
      <p>Última atualização: {texto(site.publicadoEm)}.</p>

      <h2>Quem somos</h2>
      <p>
        Esta página é de {texto(site.responsavel)}
        {site.documento && `, ${site.documento}`}
        {site.cidade && `, de ${site.cidade}`}. Contato: {texto(site.email)}.
      </p>

      <h2>O que é esta página</h2>
      <p>
        A {site.nome} é um projeto em validação: um sistema de avisos para escritórios de contabilidade.{' '}
        <strong>O produto ainda não funciona.</strong> A página serve para apresentar a ideia e ouvir quem trabalha em
        escritório.
      </p>
      <p>
        As telas, os nomes, as empresas, os valores e as conversas que aparecem são <strong>exemplos</strong>. Eles não
        são clientes, resultados ou depoimentos.
      </p>
      {site.fotos !== 'nenhuma' && (
        <p>
          As pessoas nas fotos são ilustração. Elas não são clientes da {site.nome}, não têm ligação com os nomes e
          falas dos exemplos e não recomendam o projeto.
        </p>
      )}

      <h2>O que esta página não é</h2>
      <p>
        Ela não vende nada. Não há cadastro, login, pagamento nem contratação. O que é descrito pode mudar ou não chegar
        a ser lançado. Se um dia houver um serviço, as condições e o preço serão apresentados antes, para você decidir.
      </p>

      <h2>Botão do WhatsApp</h2>
      <p>
        O botão abre uma conversa no WhatsApp com uma mensagem pronta. Nada é enviado antes de você tocar em enviar.
        Enviar a mensagem não cria contrato nem cobrança. O uso do WhatsApp segue as regras do próprio WhatsApp. Não
        mande senhas, documentos nem dados dos seus clientes.
      </p>

      <h2>Números citados</h2>
      <p>
        Os números da página vêm de pesquisas de outras organizações. As fontes estão em{' '}
        <Link href="/fontes">Dados e fontes</Link>. Eles descrevem o que essas pesquisas mediram e não são promessa de
        resultado para o seu escritório.
      </p>

      <h2>Marcas e conteúdo</h2>
      <p>
        O nome, o desenho, os textos e as telas desta página não podem ser copiados para uso comercial sem autorização,
        salvo nos casos permitidos por lei. Fotos, ícones, fontes e marcas de terceiros continuam sendo de quem as criou
        ou detém. WhatsApp é marca da Meta. A {site.nome} não tem vínculo com a Meta.
      </p>

      <h2>Responsabilidade</h2>
      <p>
        Cuidamos para que as informações estejam corretas e para que a página funcione, mas ela pode ter erros, mudar ou
        ficar fora do ar. Se achar um erro, avise pelo e-mail acima. Nada nestes termos retira ou reduz direitos que a
        lei garante a você.
      </p>

      <h2>Privacidade</h2>
      <p>
        O que acontece com os seus dados está em <Link href="/privacidade">Privacidade</Link>.
      </p>

      <h2>Mudanças, lei e foro</h2>
      <p>
        Podemos atualizar estes termos. A data no topo mostra a versão atual. Vale a lei brasileira.
        {site.cidade && ` Fica indicado o foro de ${site.cidade}, sem prejuízo do seu direito de entrar com a ação onde você mora, quando a lei permitir.`}
      </p>
    </PaginaDeTexto>
  );
}
