'use client';

import { useState } from 'react';
import { avisosDeHoje, linkWhatsApp, mensagem, type Aviso } from '../lib/whatsapp.ts';

export function Formulario({ nome, telefone }: { nome: string; telefone: string }) {
  const [aviso, setAviso] = useState<Aviso>(avisosDeHoje[0]);
  const textoDaMensagem = mensagem(aviso, nome);

  return (
    <>
      <fieldset>
        <legend>
          <h1 className="t">Como o seu escritório avisa os clientes hoje?</h1>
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
          </label>
        ))}
      </fieldset>
      <p className="mensagem-pronta" aria-live="polite">
        {textoDaMensagem}
      </p>
      <a className="bt" href={linkWhatsApp(telefone, textoDaMensagem)} target="_blank" rel="noopener">
        Enviar no WhatsApp
      </a>
    </>
  );
}
