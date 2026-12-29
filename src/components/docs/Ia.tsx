import type { ReactNode } from 'react';
import { Copiar } from './Copiar.tsx';
import { Mais } from './icones.tsx';

// Endereço de exemplo: o domínio da conexão ainda não existe.
const ENDERECO = 'https://exemplo.invalid/mcp';

const SITUACOES = [
  ['Concordou', 5, '#0a0a0a'],
  ['Quer conversar', 2, '#5c5c5c'],
  ['Não se aplica', 1, '#9a9a9a'],
  ['Só abriu', 2, '#c9c9c9'],
  ['Não abriu', 2, '#fff'],
] as const;

function Pergunta({ texto, tipo, children }: { texto: string; tipo: string; children: ReactNode }) {
  return (
    <div className="pergunta">
      <h3 className="b">
        “{texto}”<small>{tipo}</small>
      </h3>
      <div className="resposta">
        {children}
        <p className="hora">Regime do Simples, prazo 15/1/2027. Consultado às 9h41.</p>
      </div>
    </div>
  );
}

const Linhas = ({ linhas }: { linhas: [string, string][] }) => (
  <dl className="linhas">
    {linhas.map(([nome, valor]) => (
      <div key={nome}>
        <dt>{nome}</dt>
        <dd>{valor}</dd>
      </div>
    ))}
  </dl>
);

// Desenhos simplificados das telas: o texto do passo já diz o que fazer.
const Janela = ({ children, meio }: { children: ReactNode; meio?: boolean }) => (
  <div className="desenho" aria-hidden="true">
    <div className={meio ? 'janela meio' : 'janela'}>{children}</div>
  </div>
);

const Lista = ({ titulo, itens, marcado }: { titulo: string; itens: string[]; marcado: number }) => (
  <Janela>
    <p className="tt">{titulo}</p>
    {itens.map((item, i) => (
      <p key={item} className={i === marcado ? 'op marcada' : 'op'}>{item}</p>
    ))}
  </Janela>
);

const Adicionar = ({ titulo, botao, opcoes }: { titulo: string; botao: string; opcoes: string[] }) => (
  <Janela>
    <div className="entre">
      <span className="tt">{titulo}</span>
      <span className="bt claro"><Mais />{botao}</span>
    </div>
    <div className="fundo">
      {['Agenda', 'Arquivos', 'E-mail'].map((item) => (
        <p key={item} className="op">{item}</p>
      ))}
    </div>
    <div className="suspenso">
      {opcoes.map((item, i) => (
        <p key={item} className={i === opcoes.length - 1 ? 'op marcada' : 'op'}>{item}</p>
      ))}
    </div>
  </Janela>
);

const Copie = () => (
  <Janela meio>
    <p className="tt">A Artis na sua IA</p>
    <p className="rotulo">Endereço da conexão</p>
    <div className="campo"><span className="mono">{ENDERECO}</span></div>
    <div className="entre fim">
      <span className="rotulo">Endereço de exemplo.</span>
      <span className="bt">Copiar</span>
    </div>
  </Janela>
);

const Colar = ({ titulo, nome, botao }: { titulo: string; nome?: string; botao: string }) => (
  <Janela meio>
    <p className="tt">{titulo}</p>
    {nome && (
      <>
        <p className="rotulo">Nome</p>
        <div className="campo">{nome}</div>
      </>
    )}
    <p className="rotulo">Endereço</p>
    <div className="campo foco"><span className="mono">{ENDERECO}</span></div>
    <div className="entre direita"><span className="bt">{botao}</span></div>
  </Janela>
);

const Entrar = () => (
  <Janela meio>
    <div className="centro">
      <p className="g marca">Artis</p>
      <p className="tt">Entre com a sua conta</p>
    </div>
    <div className="campo cinza">E-mail</div>
    <span className="bt cheio">Continuar</span>
  </Janela>
);

const Permitir = ({ ia }: { ia: string }) => (
  <Janela meio>
    <p className="tt">O {ia} quer consultar a sua carteira</p>
    <p>Pode ver avisos, clientes e respostas</p>
    <p className="cinza">Não pode enviar nem mudar nada</p>
    <div className="botoes">
      <span className="bt">Permitir</span>
      <span className="bt claro">Não permitir</span>
    </div>
  </Janela>
);

const Conversa = () => (
  <Janela meio>
    <p className="cinza">Nova conversa</p>
    <div className="campo foco alto">
      <span><b>@Artis</b> como está o Simples?</span>
    </div>
    <div className="entre direita"><span className="bt">Perguntar</span></div>
  </Janela>
);

type Passo = [titulo: string, texto: string, desenho: ReactNode];

const Passos = ({ passos }: { passos: Passo[] }) => (
  <ol className="passos">
    {passos.map(([titulo, texto, desenho], i) => (
      <li key={titulo}>
        {desenho}
        <span className="numero" aria-hidden="true">{i + 1}</span>
        <div>
          <h3>{titulo}</h3>
          <p>{texto}</p>
        </div>
      </li>
    ))}
  </ol>
);

const Tabela = ({ linhas }: { linhas: [string, ReactNode][] }) => (
  <div className="leitura">
    {linhas.map(([titulo, texto]) => (
      <div key={titulo}>
        <h3>{titulo}</h3>
        <div className="cinza">{texto}</div>
      </div>
    ))}
  </div>
);

const CONSULTAS: [nome: string, recebe: ReactNode, devolve: string][] = [
  ['resumo_da_carteira', 'Nada', 'Avisos abertos, com prazo, total de clientes, quantos faltam e quantos há em cada situação. Sem nome de cliente.'],
  ['quem_falta', <><span className="mono">aviso</span>, opcional</>, 'Clientes que ainda não responderam: código, empresa e situação.'],
  ['buscar_cliente', <span key="n" className="mono">nome</span>, 'Clientes parecidos com o nome, com o código e a situação em cada aviso.'],
  ['historico_do_cliente', <><span className="mono">codigo</span>, que vem das outras consultas</>, 'As respostas em ordem: escolha, data e hora, e se já foi feito na Receita.'],
];

const PEDIDO = JSON.stringify({ method: 'tools/call', params: { name: 'quem_falta', arguments: { aviso: 'Simples' } } }, null, 2);

const RESPOSTA = JSON.stringify(
  {
    consultadoEm: '29/12/2026, 09:41',
    aviso: 'Regime do Simples',
    prazo: '2027-01-15',
    faltamResponder: 4,
    clientes: [
      { codigo: 'c-09', empresa: 'Ótica Horizonte', situacao: 'não abriu' },
      { codigo: 'c-10', empresa: 'Padaria do Zé', situacao: 'abriu e não respondeu' },
      { codigo: 'c-11', empresa: 'Mercado Boa Vista', situacao: 'não abriu' },
      { codigo: 'c-12', empresa: 'Escola Girassol', situacao: 'abriu e não respondeu' },
    ],
  },
  null,
  2,
);

const Codigo = ({ titulo, texto }: { titulo: string; texto: string }) => (
  <div className="codigo" data-tema="preto">
    <div className="entre">
      <span>{titulo}</span>
      <Copiar texto={texto} o={titulo.toLowerCase()} claro />
    </div>
    <pre className="mono" tabIndex={0}>{texto}</pre>
  </div>
);

export function Ia() {
  return (
    <div className="corpo">
      <h1>
        Use a Artis
        <br />
        na sua IA
      </h1>
      <p className="abre">Pergunte da carteira no Claude, no ChatGPT ou em outra IA, sem abrir o painel. Ela lê e responde. Não muda nem envia nada.</p>
      <p className="cinza">A ligação usa o MCP. MCP é o jeito padrão de ligar um sistema a uma IA.</p>

      <section id="faz">
        <h2>O que dá para fazer</h2>
        <p>Escreva do seu jeito. A IA escolhe a consulta certa e monta a resposta.</p>
        <div className="perguntas">
          <Pergunta texto="Como está o Simples?" tipo="Resumo da carteira">
            <p className="b destaque">Faltam 4 de 12.</p>
            <div className="barra" aria-hidden="true">
              {SITUACOES.map(([nome, n, cor]) => (
                <i key={nome} style={{ flex: n, background: cor }} />
              ))}
            </div>
            <ul className="chaves">
              {SITUACOES.map(([nome, n, cor]) => (
                <li key={nome}>
                  <i style={{ background: cor }} aria-hidden="true" />
                  {nome}
                  <b>{n}</b>
                </li>
              ))}
            </ul>
          </Pergunta>
          <Pergunta texto="Quem ainda não respondeu?" tipo="Quem falta">
            <p className="b destaque">Faltam 4.</p>
            <Linhas
              linhas={[
                ['Ótica Horizonte', 'Não abriu'],
                ['Padaria do Zé', 'Abriu e não respondeu'],
                ['Mercado Boa Vista', 'Não abriu'],
                ['Escola Girassol', 'Abriu e não respondeu'],
              ]}
            />
          </Pergunta>
          <Pergunta texto="A padaria respondeu?" tipo="Buscar cliente">
            <p className="b destaque">Você tem duas padarias. Qual delas?</p>
            <Linhas linhas={[['Padaria do Zé', 'Ainda não respondeu'], ['Padaria São João', 'Quer conversar']]} />
          </Pergunta>
          <Pergunta texto="O que ela falou e quando?" tipo="Histórico do cliente">
            <p className="b destaque">A Padaria São João quer conversar.</p>
            <Linhas linhas={[['Quando', '22/12/2026, às 7h58'], ['Feito na Receita', 'Ainda não']]} />
          </Pergunta>
        </div>
        <p className="exemplo">Exemplo. Empresas inventadas. O jeito de a resposta aparecer muda de uma IA para outra.</p>
      </section>

      <section id="antes">
        <h2>Antes de começar</h2>
        <Tabela
          linhas={[
            ['Ser dono do escritório', 'Só quem é dono liga a conexão no painel. Depois, cada pessoa entra com a própria conta.'],
            ['Ter uma IA que aceite conexões', 'Nem todo plano aceita. No ChatGPT, por enquanto, é preciso uma conta de empresa e usar pelo computador.'],
            ['Ligar a integração no painel', 'Abra Integrações, escolha “A Artis na sua IA” e toque em Ligar.'],
          ]}
        />
      </section>

      <section id="claude">
        <h2>Conectar no Claude</h2>
        <p>São seis passos. Os desenhos são simplificados, para mostrar só onde tocar.</p>
        <Passos
          passos={[
            ['Copie o endereço', 'No painel, em Integrações, abra “A Artis na sua IA” e toque em Copiar.', <Copie key="d" />],
            ['Abra os conectores', 'No Claude, vá até a página de personalizar e entre em Conectores.', <Lista key="d" titulo="Personalizar" itens={['Perfil', 'Conectores', 'Aparência', 'Privacidade']} marcado={1} />],
            ['Adicione um personalizado', 'Toque em Adicionar e escolha o conector personalizado.', <Adicionar key="d" titulo="Conectores" botao="Adicionar" opcoes={['Ver todos', 'Personalizado']} />],
            ['Cole o endereço', 'Cole como copiou, com /mcp no fim, e continue. O resto pode ficar como está.', <Colar key="d" titulo="Conector personalizado" botao="Continuar" />],
            ['Entre com a conta da Artis', 'Toque em Conectar. A página da Artis abre para você entrar. A senha fica só com a Artis.', <Entrar key="d" />],
            ['Permita a consulta', 'Confira o que a IA pode ver e toque em Permitir. Pronto, já dá para perguntar.', <Permitir key="d" ia="Claude" />],
          ]}
        />
        <p className="aviso">
          <b>Conta de equipe.</b> Quem administra o Claude adiciona a conexão uma vez. Depois, cada pessoa toca em Conectar e entra com a própria conta da Artis.
        </p>
      </section>

      <section id="gpt">
        <h2>Conectar no ChatGPT</h2>
        <p>Quem administra a conta de empresa faz os passos, pelo computador.</p>
        <Passos
          passos={[
            ['Copie o endereço', 'O endereço é o mesmo para qualquer IA. Em Integrações, abra “A Artis na sua IA” e toque em Copiar.', <Copie key="d" />],
            ['Abra os plugins', 'No ChatGPT, entre na página de Plugins.', <Lista key="d" titulo="Menu" itens={['Nova conversa', 'Buscar', 'Plugins', 'Projetos']} marcado={2} />],
            ['Adicione um servidor MCP', 'Toque no sinal de mais e escolha adicionar um servidor MCP personalizado.', <Adicionar key="d" titulo="Plugins" botao="Novo" opcoes={['Ver todos', 'Servidor MCP']} />],
            ['Dê um nome e cole', 'Use o nome Artis e cole o endereço. O ChatGPT avisa que é um sistema de fora: leia e confirme.', <Colar key="d" titulo="Servidor MCP" nome="Artis" botao="Criar" />],
            ['Entre e permita', 'Entre com a conta da Artis, confira o que a IA pode ver e toque em Permitir.', <Permitir key="d" ia="ChatGPT" />],
            ['Chame a Artis na conversa', 'Instale o plugin criado. Na conversa, digite @, escolha Artis e pergunte. Chame de novo a cada pergunta.', <Conversa key="d" />],
          ]}
        />
        <p className="aviso">
          <b>O botão não está onde o desenho mostra?</b> O Claude e o ChatGPT mudam os menus de tempos em tempos. Vale o que estiver na página de ajuda de cada um.
        </p>
      </section>

      <section id="outra">
        <h2>Outra IA</h2>
        <p>Funciona com qualquer IA que aceite MCP. Procure por “conexões”, “conectores” ou “MCP” nas configurações e use estes dados.</p>
        <div className="leitura curta">
          <div>
            <h3>Endereço</h3>
            <div>
              <span className="mono">{ENDERECO}</span>
              <p className="cinza">Endereço de exemplo. O seu aparece no painel.</p>
              <Copiar texto={ENDERECO} o="o endereço" />
            </div>
          </div>
          <div>
            <h3>Entrada</h3>
            <div>
              Com a sua conta da Artis. Se a IA perguntar o tipo, escolha OAuth, que é entrar com a própria conta.
              <p className="cinza">Nunca cole a sua senha da Artis na conversa.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="nao">
        <div className="bloco" data-tema="preto">
          <div>
            <h2>O que ela não faz</h2>
            <p>Ela só lê. O que muda alguma coisa continua no painel, com você.</p>
          </div>
          <ul className="b">
            {['Não envia mensagem.', 'Não cobra cliente.', 'Não muda resposta.', 'Não marca como feito.', 'Não recomenda regime.'].map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="dados">
        <h2>Seus dados</h2>
        <p>Quando você pergunta, os dados abaixo vão para a empresa da IA que você usa, que pode tratá-los fora do Brasil. Use conta de empresa, sem treino com suas conversas, e avise sua equipe e seus clientes.</p>
        <div className="colunas">
          {(
            [
              ['Passa pela empresa da IA', ['Nome das empresas', 'Respostas, com data e hora']],
              ['Não sai do painel', ['Telefone do cliente', 'Link do cliente', 'Senha da Artis', 'Nome de quem respondeu', 'Quem da equipe cuida de cada cliente']],
            ] as const
          ).map(([titulo, itens]) => (
            <div key={titulo}>
              <h3>{titulo}</h3>
              <ul>
                {itens.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Tabela
          linhas={[
            ['Ver quem conectou', 'No painel, em Integrações, abra “A Artis na sua IA”. Ali estão as pessoas da equipe que conectaram e as últimas consultas.'],
            ['Desligar', 'No mesmo lugar, toque em “Desligar para todos”. A IA deixa de consultar na hora. O que já apareceu em conversas segue as regras de guarda da empresa da IA, mesmo depois que você apagar.'],
          ]}
        />
      </section>

      <section id="erro">
        <h2>Não funcionou?</h2>
        <Tabela
          linhas={(
            [
              ['Não conecta', ['Veja no painel se a integração está ligada.', 'Copie o endereço de novo. Ele termina em /mcp e não tem espaço.', 'Entre com a conta da Artis do escritório certo.']],
              ['Não encontra o cliente', ['Use o nome da empresa como está na Carteira. Uma parte dele já serve.', 'Se houver dois parecidos, a IA pergunta qual.', 'Confira se ele está na carteira deste escritório.']],
              ['A resposta está velha', ['Olhe a hora da consulta. Toda resposta da Artis traz uma.', 'Peça: “consulte a Artis de novo”.', 'Se o painel mostrar outra coisa, vale o painel.']],
            ] as const
          ).map(([titulo, itens]) => [
            titulo,
            <ol key={titulo} className="numerada">
              {itens.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>,
          ])}
        />
      </section>

      <section id="dev">
        <h2>Para quem programa</h2>
        <p>MCP remoto, por HTTP. São quatro consultas, todas só de leitura.</p>
        <table className="consultas">
          <thead>
            <tr>
              <th>Consulta</th>
              <th>Recebe</th>
              <th>Devolve</th>
            </tr>
          </thead>
          <tbody>
            {CONSULTAS.map(([nome, recebe, devolve]) => (
              <tr key={nome}>
                <td className="mono">{nome}</td>
                <td data-rotulo="Recebe: ">{recebe}</td>
                <td data-rotulo="Devolve: ">{devolve}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="exemplos">
          <div>
            <Codigo titulo="Pedido" texto={PEDIDO} />
            <p className="cinza">Toda resposta traz a hora da consulta. Quando há dúvida, traz também uma mensagem com o que perguntar.</p>
          </div>
          <Codigo titulo="Resposta, resumida" texto={RESPOSTA} />
        </div>
        <h3 className="sub">Limites</h3>
        <Tabela
          linhas={[
            ['Texto', 'Cada campo aceita de 1 a 80 letras.'],
            ['Escritório', 'Vem da conta que entrou, nunca da pergunta. Um escritório não vê o outro.'],
            ['Listas grandes', 'Virão em partes de 50. Ainda em preparo.'],
          ]}
        />
        <h3 className="sub">Quando não dá certo</h3>
        <Tabela
          linhas={[
            ['Campo vazio ou comprido', 'O pedido volta como erro, sem consultar a carteira.'],
            ['Mais de um aviso aberto', 'Volta a lista de avisos, para a IA perguntar qual.'],
            ['Cliente ou código que não existe', 'Volta uma mensagem e nenhum cliente.'],
          ]}
        />
      </section>

      <div className="vizinhos">
        <p><span>Anterior</span><b className="b">Integrações</b><em>Em breve</em></p>
        <p><span>Próximo</span><b className="b">Segurança e dados</b><em>Em breve</em></p>
      </div>
    </div>
  );
}
