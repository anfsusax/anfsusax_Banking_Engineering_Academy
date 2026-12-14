const registros = [
  ['001', 'Definição da visão do banco', 'Estabelecer uma plataforma educacional progressiva.', 'Visão aprovada', 'Sem data confirmada'],
  ['002', 'Capacidades bancárias', 'Organizar responsabilidades do negócio.', 'Mapa de capacidades como referência conceitual', 'Sem data confirmada'],
  ['003', 'Onze contextos candidatos', 'Distinguir arquitetura atual de arquitetura alvo.', 'Setas e limites de responsabilidade definidos', 'Sem data confirmada'],
  ['004', 'Arquitetura alvo', 'Preparar a expansão sem afirmar implementação.', 'Matriz de candidatos e grupos definidos', 'Sem data confirmada'],
  ['005', 'Estrutura inicial da Solution', 'Organizar projetos e documentação.', 'Estrutura informada pelo responsável', 'Confirmação do arquivo real pendente'],
  ['006', 'Linguagem ubíqua em português', 'Evitar divergência entre negócio e código.', 'Nomes oficiais dos onze contextos', 'Sem data confirmada'],
  ['007', 'Documentação visual e depuração', 'Tornar o processo evolutivo compreensível.', 'Protocolos educacionais preparados', 'Sem data confirmada'],
  ['008', 'Início da descoberta de Clientes', 'Compreender Pessoa, Cliente, Usuário, Titular e conta.', 'Modelagem ainda em discussão', 'Implementação não confirmada'],
]

export function DiaryPage() {
  return (
    <div className="page education-page">
      <header className="lesson-header">
        <div className="eyebrow">Diário de Engenharia</div>
        <h1>Evolução documentada</h1>
        <p>Uma linha do tempo baseada no estágio autorizado. Datas e resultados técnicos não são inferidos.</p>
      </header>
      <section className="diary-timeline">
        {registros.map(([id, titulo, problema, decisao, pendencia]) => (
          <article className="diary-entry" key={id}>
            <div className="diary-id">{id}</div>
            <div>
              <h2>{titulo}</h2>
              <p><strong>Problema:</strong> {problema}</p>
              <p><strong>Decisão ou evidência:</strong> {decisao}</p>
              <p><strong>Pendência:</strong> {pendencia}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
