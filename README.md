# Regularizar Agro - PWA para Apoio à Regularização Ambiental Rural

Uma aplicação web progressiva (PWA) desenvolvida para auxiliar produtores rurais na gestão e consulta de informações sobre regularização ambiental. O sistema inclui ferramentas práticas como calculadora de reserva legal e mapeamento de assistência técnica local.

## 🚀 Funcionalidades

- **Calculadora de Reserva Legal:** Cálculo automático baseado na área e no bioma (Amazônia, Cerrado, etc).
- **Encontrar Assistência:** Localização de escritórios e técnicos para apoio à regularização.
- **Materiais de Apoio:** Acesso a checklists, cartilhas e documentos necessários para o processo.
- **Canal de Dúvidas:** Sistema integrado para envio de perguntas aos administradores.
- **PWA (Progressive Web App):** Pode ser instalado no celular e funciona offline após o primeiro carregamento.

## 🛠️ Tecnologias Utilizadas

- **Frontend:** HTML5, CSS3 (Vanilla), JavaScript Moderno.
- **Backend:** PHP (Gerenciamento de arquivos e mensagens).
- **Dados:** Armazenamento em JSON para portabilidade e simplicidade.
- **PWA:** Service Workers e Web App Manifest.

## ⚙️ Configuração para Desenvolvedores

### Pré-requisitos
- Servidor PHP (Apache/Nginx) - ex: XAMPP, Laragon ou hospedagem comum.

### Instalação
1. Clone este repositório:
   ```bash
   git clone https://github.com/jayne-medeiros/regularizar-agro.git
   ```
2. Certifique-se de que a pasta `uploads/` tem permissão de escrita.
3. Configure sua senha administrativa no arquivo `upload.php` na linha 7.

## 🔒 Segurança

Os arquivos de dados (`database.json`, `messages.json`, `locations.json`) e a pasta `uploads/` estão no `.gitignore` por segurança para evitar a exposição de dados de usuários e produtores.

---
Desenvolvido para facilitar o acesso à informação rural.
