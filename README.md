# William Ramirez

Monto fluxos no n8n, atendimento com IA no WhatsApp e sistemas web.

**[Abrir o portfólio](https://willramirezz.github.io)** (tem um fluxo com aprovação humana para testar na própria página)

Os vídeos usam dados fictícios. Os fluxos do n8n aparecem redesenhados, com os passos resumidos; as telas do Athanor e da Central da Magia são gravações de verdade. O código dos projetos é privado; aqui fica só o da página.

## Monitor de tendências e concorrentes

Todo dia, às 8h, lê notícias e páginas públicas, tira o que já saiu e escreve um relatório com fontes no Slack. Outro fluxo propõe o post do dia, e uma pessoa publica. n8n, RSS, Gemini, Claude e Slack.

![O fluxo lê notícias, tira as repetidas e entrega um relatório com fontes](midia/tendencias.gif)

## Atendimento com IA no WhatsApp

Lê o histórico e a agenda, responde e marca o horário. Quando a pessoa pede um atendente, para de responder e passa o resumo à equipe. n8n, LangChain, Claude e PostgreSQL.

![O robô marca um horário e depois chama uma pessoa](midia/whatsapp.gif)

## Equipe de agentes no Slack

Cada canal tem o seu agente. O gerente consulta os outros e devolve uma resposta só. n8n, LangChain, Claude e PostgreSQL.

![O gerente consulta dois agentes e responde no Slack](midia/equipe.gif)

## Athanor, CRM para clínicas

Agenda, conversas do WhatsApp, funil e financeiro no mesmo sistema. React, TypeScript, Node, Supabase e Docker.

![Agenda da semana, conversas e funil do Athanor](midia/athanor.gif)

## Central da Magia, terapias com hora marcada

A pessoa escolhe a terapia, o terapeuta e o horário. O pagamento ainda está em modo de teste. React, TypeScript, PocketBase, n8n e Gemini.

![Escolha da terapia, do terapeuta e do horário](midia/central.gif)
