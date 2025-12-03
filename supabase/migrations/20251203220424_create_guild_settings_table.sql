/*
  # Criar tabela de configurações do bot de sugestões

  1. Nova Tabela
    - `guild_settings`
      - `guild_id` (text, chave primária) - ID do servidor Discord
      - `suggestion_channel_id` (text, nullable) - ID do canal onde usuários enviam sugestões
      - `logs_channel_id` (text, nullable) - ID do canal onde as sugestões são enviadas para análise
      - `created_at` (timestamptz) - Data de criação do registro
      - `updated_at` (timestamptz) - Data da última atualização

  2. Segurança
    - Habilitar RLS na tabela `guild_settings`
    - Adicionar política para permitir leitura e escrita para usuários autenticados
*/

CREATE TABLE IF NOT EXISTS guild_settings (
  guild_id text PRIMARY KEY,
  suggestion_channel_id text,
  logs_channel_id text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE guild_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all operations for authenticated users"
  ON guild_settings
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);