-- Greenhas Log - Schema do Banco de Dados
-- Execute este SQL no SQL Editor do Supabase (database.new)

-- Criar enum de status
CREATE TYPE pedido_status AS ENUM (
  'pedido_realizado',
  'pagamento_confirmado',
  'pedido_enviado',
  'pedido_entregue'
);

-- Criar tabela de pedidos
CREATE TABLE pedidos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  numero_pedido TEXT UNIQUE NOT NULL,
  produto TEXT NOT NULL,
  fornecedor TEXT NOT NULL,
  quantidade NUMERIC NOT NULL DEFAULT 0,
  valor_usd NUMERIC NOT NULL DEFAULT 0,
  valor_brl NUMERIC NOT NULL DEFAULT 0,
  data_prevista DATE,
  porto_origem TEXT,
  porto_destino TEXT,
  status pedido_status NOT NULL DEFAULT 'pedido_realizado',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Trigger para auto-update de updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER pedidos_updated_at
  BEFORE UPDATE ON pedidos
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Políticas RLS abertas para desenvolvimento
ALTER TABLE pedidos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all select" ON pedidos FOR SELECT USING (true);
CREATE POLICY "Allow all insert" ON pedidos FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow all update" ON pedidos FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow all delete" ON pedidos FOR DELETE USING (true);

-- Índices
CREATE INDEX idx_pedidos_status ON pedidos (status);
CREATE INDEX idx_pedidos_fornecedor ON pedidos (fornecedor);
CREATE INDEX idx_pedidos_data_prevista ON pedidos (data_prevista);
