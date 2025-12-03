# Bot de Sugestões Discord - Nexus Store

Bot profissional para gerenciar sugestões no Discord com sistema completo de aprovação/recusa e notificações por DM.

## Funcionalidades

- **Sistema de Slash Commands**: Todos os comandos são slash commands modernos
- **Controle de Permissões**: Apenas usuários autorizados podem usar os comandos
- **Gestão de Canais**: Configure canais específicos para receber sugestões e logs
- **Sistema de Aprovação**: Botões interativos para aceitar ou recusar sugestões
- **Notificações Automáticas**: DM automática para o usuário quando sua sugestão é aprovada/recusada
- **Banco de Dados**: Integração com Supabase para persistência de configurações

## Comandos Disponíveis

### `/mensagem_sugestao`
Envia uma mensagem embed explicando como enviar sugestões no canal atual.

### `/canal_sugestao`
Define o canal onde os usuários enviarão suas sugestões. Mensagens neste canal são automaticamente capturadas e deletadas.

### `/logs_sugestao`
Define o canal onde as sugestões serão enviadas para análise dos administradores, com botões de Aceitar/Recusar.

## Configuração

1. **Configure o arquivo `.env`** com suas credenciais:
   ```env
   DISCORD_TOKEN=seu_token_do_bot_aqui
   DISCORD_CLIENT_ID=seu_client_id_aqui
   ```

2. **Obtenha as credenciais do Discord**:
   - Acesse o [Discord Developer Portal](https://discord.com/developers/applications)
   - Crie uma nova aplicação ou selecione uma existente
   - Na aba "Bot", copie o token e adicione em `DISCORD_TOKEN`
   - Na aba "OAuth2", copie o Client ID e adicione em `DISCORD_CLIENT_ID`

3. **Permissões necessárias do bot**:
   - Read Messages/View Channels
   - Send Messages
   - Manage Messages
   - Embed Links
   - Use Slash Commands

4. **Invite o bot para seu servidor**:
   - No Developer Portal, vá em OAuth2 > URL Generator
   - Selecione os scopes: `bot` e `applications.commands`
   - Selecione as permissões necessárias
   - Use a URL gerada para adicionar o bot ao servidor

## Como Usar

1. **Inicie o bot**:
   ```bash
   npm start
   ```

2. **Configure os canais**:
   - Use `/canal_sugestao` para definir onde usuários enviarão sugestões
   - Use `/logs_sugestao` para definir onde as sugestões aparecerão para análise

3. **Envie a mensagem de instruções**:
   - Use `/mensagem_sugestao` no canal de sugestões para informar os usuários

4. **Gerencie sugestões**:
   - Quando alguém enviar uma mensagem no canal de sugestões, ela aparecerá no canal de logs
   - Clique em "Aceitar" ou "Recusar" para processar a sugestão
   - O usuário receberá automaticamente uma DM com o resultado

## Estrutura do Projeto

```
.
├── commands/
│   ├── mensagem_sugestao.js    # Comando para enviar mensagem de instruções
│   ├── canal_sugestao.js       # Comando para configurar canal de sugestões
│   └── logs_sugestao.js        # Comando para configurar canal de logs
├── config/
│   └── supabase.js             # Configuração do cliente Supabase
├── index.js                    # Arquivo principal do bot
├── package.json                # Dependências e scripts
└── .env                        # Variáveis de ambiente (não versionado)
```

## Usuários Autorizados

Apenas os usuários com os seguintes IDs podem usar os comandos:
- `960213535340761088`
- `1413562136071770123`

Para adicionar mais usuários autorizados, edite o array `AUTHORIZED_USERS` no arquivo `index.js`.

## Banco de Dados

O bot usa Supabase para armazenar as configurações de cada servidor:
- Canal de sugestões
- Canal de logs

A tabela `guild_settings` é criada automaticamente na primeira execução.

## Suporte

Para problemas ou dúvidas, verifique:
1. Se todas as variáveis de ambiente estão configuradas corretamente
2. Se o bot tem as permissões necessárias no servidor
3. Se os comandos foram sincronizados corretamente (mensagem no console ao iniciar)
