'use client';

import { useState } from 'react';
import { avisosDeHoje, linkWhatsApp, mensagem, type Aviso } from '../lib/whatsapp.ts';
import { Botao } from './Botao.tsx';
import { Check } from './icones.tsx';

export function Formulario({ nome, telefone }: { nome: string; telefone: string }) {
  const [aviso, setAviso] = useState<Aviso>(avisosDeHoje[0]);
  const textoDaMensagem = mensagem(aviso, nome);

  return (
    <div className="conversa-grade">
      <fieldset className="opcoes">
        <legend>
          <h2 className="titulo">Como o seu escritório avisa os clientes hoje?</h2>
        </legend>
        {avisosDeHoje.map((opcao) => (
          <label className="opcao" key={opcao.id}>
            <input
              type="radio"
              name="aviso"
              value={opcao.id}
              autoComplete="off"
              checked={opcao.id === aviso.id}
              onChange={() => setAviso(opcao)}
            />
            <span>{opcao.rotulo}</span>
            <span className="opcao-marca" aria-hidden="true">
              <Check />
            </span>
          </label>
        ))}
      </fieldset>
      <div className="envio">
        <p className="mensagem-pronta" aria-live="polite">
          {textoDaMensagem}
        </p>
        <Botao tipo="link" tom="claro" externo href={linkWhatsApp(telefone, textoDaMensagem)}>
          Enviar no WhatsApp
        </Botao>
      </div>
    </div>
  );
}
