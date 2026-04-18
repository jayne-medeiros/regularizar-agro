# Regularizar Agro

> PWA para auxílio à regularização ambiental rural no Brasil

[![Status](https://img.shields.io/badge/status-ativo-brightgreen)](https://github.com/jayne-medeiros/regularizar-agro)
[![Stack](https://img.shields.io/badge/stack-HTML%20%2F%20PHP%20%2F%20PWA-orange)](https://github.com/jayne-medeiros/regularizar-agro)

---

## Sobre o projeto

Regularizar propriedades rurais no Brasil é um processo burocrático, técnico e pouco acessível para a maioria dos pequenos produtores. Muitos perdem prazos, cometem erros no CAR (Cadastro Ambiental Rural) ou não sabem como calcular a Reserva Legal exigida por lei para seu bioma.

O **Regularizar Agro** é um PWA criado para simplificar esse processo, oferecendo ferramentas práticas diretamente no celular — sem necessidade de conexão constante com a internet.

---

## Funcionalidades

- **Calculadora de Reserva Legal** — cálculo automático baseado na área e no bioma (Amazônia, Cerrado, Caatinga, Mata Atlântica, Pampa, Pantanal)
- **Encontrar Assistência** — localização de escritórios e técnicos para apoio à regularização por região
- **Materiais de Apoio** — acesso a checklists, cartilhas e documentos necessários para o processo
- **Canal de Dúvidas** — sistema integrado para envio de perguntas aos administradores
- **PWA** — pode ser instalado no celular e funcionar offline após o primeiro carregamento

---

## Tecnologias

| Tecnologia | Uso |
|---|---|
| HTML5 + CSS3 + JavaScript | Frontend (Vanilla) |
| PHP | Backend — gerenciamento de arquivos e mensagens |
| JSON | Armazenamento de dados para portabilidade e simplicidade |
| Service Workers + Web App Manifest | Suporte PWA e funcionamento offline |

---

## Como rodar localmente

**Pré-requisitos:** servidor PHP (Apache/Nginx) — ex: XAMPP, Laragon ou hospedagem comum.

```bash
# 1. Clone o repositório
git clone https://github.com/jayne-medeiros/regularizar-agro.git

# 2. Certifique-se de que a pasta uploads/ tem permissão de escrita

# 3. Configure sua senha administrativa em upload.php na linha 7
```

---

## Segurança

Os arquivos de dados (`database.json`, `messages.json`, `locations.json`) e a pasta `uploads/` estão no `.gitignore` para evitar a exposição de dados de usuários e produtores.

---

## Contexto

Desenvolvido a partir da experiência prática com **geoprocessamento, extensão rural e agroecologia** no semiárido paraibano. O projeto une conhecimento técnico de campo com desenvolvimento web para criar uma ferramenta que produtores rurais realmente conseguem usar.

Faz parte do portfólio de soluções digitais voltadas ao campo da [Lumio](https://hlumio.com/portfolio).

---

## Autora

**Jayne Medeiros** — Desenvolvedora Web & UX | Agroecóloga | Inovação Digital para o Campo

- LinkedIn: [linkedin.com/in/jaynemedeiros](https://linkedin.com/in/jaynemedeiros)
- Portfólio: [hlumio.com/portfolio](https://hlumio.com/portfolio)
- GitHub: [github.com/jayne-medeiros](https://github.com/jayne-medeiros)
