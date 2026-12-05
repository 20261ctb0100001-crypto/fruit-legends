# Monster World

Protótipo original de aventura e captura de criaturas para Roblox, escrito em Luau.

## Implementado nesta versão

- Vila Aurora e Rota Verde construídas por script no servidor, com praça, trilha, lago e árvores simples.
- Interface inicial com suporte a mouse e toque.
- Escolha de Embercub (Fogo), Mossling (Natureza) ou Aquaff (Água).
- Seis criaturas originais no catálogo; encontros selvagens incluem Stonekin, Voltkit e Glimmerfin.
- Batalha básica: ataque, contra-ataque, HP, XP, moedas e subida de nível.
- Captura com chance de sucesso após enfraquecer a criatura; equipe limitada a quatro neste protótipo.
- Validação das ações importantes no servidor.

## Estrutura

- `src/ReplicatedStorage/Shared/MonsterCatalog.lua`: dados das criaturas.
- `src/ServerScriptService/Server/Bootstrap.server.lua`: mapa, perfil temporário, encontros, batalha e captura.
- `src/StarterPlayer/StarterPlayerScripts/MonsterWorld.client.lua`: interface do jogador.
- `default.project.json`: mapeamento do projeto Rojo.

## Como testar no computador

1. Instale o Roblox Studio e abra uma experiência Baseplate.
2. Instale/configure Rojo no computador.
3. Na pasta do repositório, execute `rojo serve` e conecte o plugin Rojo no Studio.
4. Confira se os scripts aparecem nos serviços indicados pelo projeto.
5. Use **Test > Start** com um jogador e teste escolha inicial, exploração, ataque e captura.

## Limitações conhecidas

Esta é uma primeira fatia jogável, não o jogo completo. Os dados do jogador ainda ficam apenas em memória e são perdidos ao sair. Ainda faltam salvamento persistente, modelos 3D próprios e animações, cidades adicionais, NPCs e missões, ginásios e insígnias, evolução visual, trocas e PvP. Esses sistemas precisam ser implementados e testados antes de publicar.

## Originalidade

Criaturas, nomes, mundo e história são originais. O projeto usa apenas a ideia geral do gênero de aventura e captura de criaturas, sem reproduzir personagens, artes ou nomes de franquias existentes.
