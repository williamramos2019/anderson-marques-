# 📋 Guia de Instalação - A1 Engenharia no cPanel

## ✅ Requisitos do Servidor

- **Node.js 18+** (verifique se está disponível no seu cPanel)
- **Hospedagem compartilhada** compatível com Node.js
- **SSL/HTTPS** (recomendado)
- **Domínio configurado**

---

## 🚀 Passo a Passo da Instalação

### **Passo 1: Upload dos Arquivos**

1. **Faça login no cPanel** da sua hospedagem
2. **Abra o Gerenciador de Arquivos** (File Manager)
3. **Navegue até** `public_html` (ou pasta do seu domínio)
4. **Faça upload** de todos os arquivos desta pasta `cpanel-deploy`
5. **Extraia todos os arquivos** (se necessário)

### **Passo 2: Estrutura dos Arquivos**

Certifique-se de que a estrutura esteja assim:
```
public_html/
├── index.js                 # Servidor principal
├── package-production.json  # Dependências
├── public/                  # Arquivos estáticos
│   ├── index.html
│   └── assets/
│       ├── *.js
│       ├── *.css
│       └── *.png
└── attached_assets/         # Imagens da galeria
    ├── Photoroom-*.png      # Logo principal
    └── generated_images/    # Imagens da galeria
```

### **Passo 3: Instalação das Dependências**

1. **Acesse o Terminal SSH** (ou Terminal no cPanel se disponível)
2. **Navegue até** a pasta do projeto:
   ```bash
   cd public_html
   ```
3. **Instale as dependências**:
   ```bash
   npm install --production
   ```

### **Passo 4: Configuração do Node.js**

1. **No cPanel**, procure por **"Node.js App"** ou **"Setup Node.js App"**
2. **Clique em "Create Application"**
3. **Configure:**
   - **Node.js Version:** 18+ (mais recente disponível)
   - **Application Mode:** Production  
   - **Application Root:** `public_html` (ou pasta do domínio)
   - **Application URL:** seu domínio principal
   - **Application Startup File:** `index.js`

### **Passo 5: Variáveis de Ambiente**

1. **Na configuração do Node.js**, adicione as variáveis:
   ```
   NODE_ENV=production
   PORT=3000
   ```
2. **Salve as configurações**

### **Passo 6: Iniciar a Aplicação**

1. **Clique em "Start"** na interface do Node.js
2. **Aguarde** o aplicativo inicializar
3. **Teste** acessando seu domínio

---

## 🔧 Configurações Adicionais

### **SSL/HTTPS (Recomendado)**

1. **No cPanel**, vá para **"SSL/TLS"**
2. **Ative Let's Encrypt** para o domínio
3. **Force HTTPS Redirect** para maior segurança

### **Cache e Performance**

1. **Configure cache** no `.htaccess` (se suportado):
   ```apache
   # Cache estático por 30 dias
   <FilesMatch "\\.(css|js|png|jpg|jpeg|gif|ico|svg)$">
       Header set Cache-Control "max-age=2592000, public"
   </FilesMatch>
   ```

### **Monitoramento**

- **Logs da aplicação**: Disponíveis no painel Node.js
- **CPU/Memória**: Monitore no cPanel
- **Uptime**: Configure alerts se disponível

---

## ❗ Solução de Problemas

### **Erro: "Application failed to start"**

1. ✅ **Verifique** se Node.js 18+ está instalado
2. ✅ **Confirme** que `package-production.json` foi renomeado para `package.json`
3. ✅ **Execute** `npm install` novamente
4. ✅ **Verifique logs** no painel do Node.js

### **Erro: "Module not found"**

1. ✅ **Certifique-se** de que todas as dependências foram instaladas
2. ✅ **Execute**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install --production
   ```

### **Site não carrega**

1. ✅ **Verifique** se a aplicação está rodando (status "Running")
2. ✅ **Confirme** a configuração de domínio no cPanel
3. ✅ **Teste** o SSL/HTTPS
4. ✅ **Limpe cache** do navegador

### **Imagens não aparecem**

1. ✅ **Verifique** se a pasta `attached_assets` foi copiada corretamente
2. ✅ **Confirme** permissões de leitura (chmod 644 para arquivos)
3. ✅ **Teste** acessando uma imagem diretamente via URL

---

## 📞 Suporte Técnico

### **Logs Importantes**

- **Aplicação Node.js**: cPanel → Node.js App → View Logs
- **Erro Apache/Nginx**: cPanel → Error Logs
- **Acesso**: cPanel → Raw Access Logs

### **Comandos Úteis**

```bash
# Verificar status
npm start

# Reinstalar dependências
npm install --production

# Verificar versão Node.js
node --version

# Verificar porta em uso
netstat -tlnp | grep :3000
```

---

## 🎯 Resultado Final

Após a instalação bem-sucedida, seu site terá:

- ✅ **Site responsivo** funcionando perfeitamente
- ✅ **Galeria de fotos** profissional com 6 imagens
- ✅ **Seção de clientes** com logos de empresas
- ✅ **Compartilhamento social** completo
- ✅ **SEO otimizado** para Google
- ✅ **Performance** otimizada para produção

**🚀 Parabéns! Seu site A1 Engenharia está online!**

---

*📧 Em caso de dúvidas técnicas, consulte a documentação do seu provedor de hospedagem ou entre em contato com o suporte técnico.*