-- ======================
-- B79的提示词工坊 - 创建用户表
-- ======================

-- 1. 创建用户表
CREATE TABLE IF NOT EXISTS app_users (
  id SERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 2. 插入用户（这里改账号密码）
INSERT INTO app_users (username, password) VALUES ('xiaoluo', '1234567uu');

-- 3. 开启行级安全
ALTER TABLE app_users ENABLE ROW LEVEL SECURITY;

-- 4. 允许登录查询
CREATE POLICY "anon_select" ON app_users FOR SELECT USING (true);

-- 5. 查看结果
SELECT * FROM app_users;
