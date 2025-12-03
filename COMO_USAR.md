# Como Configurar e Usar o Bot

## Passo 1: Configurar o Bot no Discord

### 1.1 Criar/Configurar a Aplicação
1. Acesse: https://discord.com/developers/applications
2. Clique em "New Application" ou selecione uma existente
3. Dê um nome ao bot (ex: "Nexus Store Sugestões")

### 1.2 Obter o Token do Bot
1. Vá na aba "Bot" no menu lateral
2. Clique em "Reset Token" ou copie o token existente
3. IMPORTANTE: Salve este token, você não poderá vê-lo novamente
4. Role para baixo e ative as "Privileged Gateway Intents":
   - ✅ MESSAGE CONTENT INTENT (obrigatório)
   - ✅ SERVER MEMBERS INTENT (recomendado)

### 1.3 Obter o Client ID
1. Vá na aba "OAuth2" > "General"
2. Copie o "CLIENT ID"

### 1.4 Configurar o arquivo .env
Abra o arquivo `.env` e substitua:
```env
DISCORD_TOKEN=cole_seu_token_aqui
DISCORD_CLIENT_ID=cole_seu_client_id_aqui
```

## Passo 2: Adicionar o Bot ao Servidor

### 2.1 Gerar URL de Convite
1. No Discord Developer Portal, vá em "OAuth2" > "URL Generator"
2. Selecione os seguintes scopes:
   - ✅ bot
   - ✅ applications.commands

3. Selecione as seguintes permissões:
   - ✅ Read Messages/View Channels
   - ✅ Send Messages
   - ✅ Manage Messages (para deletar mensagens no canal de sugestões)
   - ✅ Embed Links
   - ✅ Read Message History
   - ✅ Use Slash Commands

4. Copie a URL gerada no final da página

### 2.2 Adicionar ao Servidor
1. Cole a URL no navegador
2. Selecione o servidor onde quer adicionar o bot
3. Clique em "Autorizar"

## Passo 3: Iniciar o Bot

```bash
npm start
```

Você verá estas mensagens se tudo estiver correto:
```
✅ Bot conectado como [nome do bot]
🔄 Iniciando registro de comandos slash...
✅ Comandos slash registrados com sucesso!
```

## Passo 4: Configurar no Servidor Discord

### 4.1 Criar os Canais
Crie dois canais no seu servidor:
1. **#sugestões** - Onde os usuários enviarão sugestões
2. **#logs-sugestões** - Onde você verá as sugestões para aprovar/recusar (privado)

### 4.2 Configurar os Canais no Bot
Use os comandos (apenas você e o outro usuário autorizado podem usar):

1. `/canal_sugestao` - Selecione o canal #sugestões
2. `/logs_sugestao` - Selecione o canal #logs-sugestões
3. `/mensagem_sugestao` - Use no canal #sugestões para enviar as instruções

## Passo 5: Testar

### 5.1 Enviar uma Sugestão de Teste
1. Vá ao canal #sugestões
2. Digite qualquer mensagem (ex: "Adicionar mais bots")
3. A mensagem será automaticamente deletada
4. Uma embed aparecerá no canal #logs-sugestões

### 5.2 Aprovar/Recusar
1. No canal #logs-sugestões, você verá a sugestão com dois botões
2. Clique em "Aceitar" ou "Recusar"
3. O usuário receberá uma DM automática com o resultado

## Fluxo Completo do Sistema

```
Usuário envia mensagem → Canal de sugestões
                    ↓
              Mensagem deletada
                    ↓
         Embed aparece no canal de logs
                    ↓
      Admin clica em Aceitar ou Recusar
                    ↓
        Usuário recebe DM automática
```

## Solução de Problemas

### Bot não responde aos comandos
- Verifique se o bot está online
- Confirme que seu ID está na lista de usuários autorizados
- Aguarde alguns minutos para os comandos sincronizarem

### Mensagens não são capturadas
- Verifique se configurou o canal correto com `/canal_sugestao`
- Confirme que o bot tem permissão "Manage Messages"

### DM não é enviada
- Certifique-se de que o usuário permite DMs de membros do servidor
- Verifique se o bot está online quando clicar nos botões

### Emojis não aparecem
- Os emojis personalizados são específicos do seu servidor
- Se eles não existirem, aparecerão apenas os códigos

## Adicionar Mais Administradores

Para adicionar mais usuários que podem usar os comandos:

1. Abra o arquivo `index.js`
2. Encontre a linha 7:
   ```javascript
   const AUTHORIZED_USERS = ['960213535340761088', '1413562136071770123'];
   ```
3. Adicione o ID do usuário:
   ```javascript
   const AUTHORIZED_USERS = ['960213535340761088', '1413562136071770123', 'NOVO_ID_AQUI'];
   ```
4. Reinicie o bot

### Como obter o ID de um usuário:
1. No Discord, ative o "Modo Desenvolvedor" em Configurações > Avançado
2. Clique com botão direito no usuário
3. Clique em "Copiar ID"
