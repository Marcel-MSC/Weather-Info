# 🌱 Cana Weather

[![Python](https://img.shields.io/badge/Python-3.11+-blue.svg)](https://python.org) [![FastAPI](https://img.shields.io/badge/FastAPI-0.104-green.svg)](https://fastapi.tiangolo.com) [![Next.js](https://img.shields.io/badge/Next.js-14.0-black.svg)](https://nextjs.org) [![Docker](https://img.shields.io/badge/Docker-blue.svg)](https://www.docker.com/) [![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Cana Weather** é um sistema de monitoramento climático inteligente, focado nas necessidades de produtores de cana-de-açúcar. O projeto utiliza uma arquitetura de microsserviços e aplica diversos padrões de design para garantir um código limpo, escalável e de fácil manutenção.

## 🎯 Sobre o Projeto

O objetivo é fornecer dados climáticos precisos e recomendações agrícolas, ajudando os produtores a tomar decisões mais assertivas sobre plantio, colheita e manejo da lavoura. A aplicação obtém coordenadas geográficas de uma cidade e busca a previsão do tempo em provedores externos, consolidando os dados em uma interface simples e intuitiva.

## 🏗️ Arquitetura

A aplicação é dividida em dois serviços principais, que rodam em containers Docker independentes:

- **`backend`**: Uma API RESTful desenvolvida em Python com **FastAPI**. É responsável por toda a lógica de negócio: geocodificação, consulta a APIs de clima, cache de dados e orquestração dos serviços.
- **`frontend`**: Uma aplicação web moderna desenvolvida com **Next.js** e **TypeScript**. Consome a API do backend e apresenta os dados climáticos ao usuário de forma amigável e responsiva.

A comunicação entre os serviços é feita via requisições HTTP, e o **Docker Compose** orquestra a rede e a inicialização de todos os containers.

## 🚀 Funcionalidades

- **🌤️ Previsão do Tempo em Tempo Real** - Dados precisos para agricultura
- **📍 Geocodificação Automática** - Converte nome de cidade em coordenadas.
- **⚡ Cache Inteligente** - Respostas rápidas para consultas repetidas usando Redis.
- **📱 Interface Moderna** - Design responsivo com Next.js e Tailwind CSS.
- **🏗️ Arquitetura Escalável** - Microsserviços com Docker para fácil expansão.
- **🎯 Padrões de Design** - Código robusto e de fácil manutenção.

## 💡 Padrões de Design Aplicados

A aplicação foi construída com base em padrões de design para resolver problemas comuns de forma elegante e eficiente.

| Padrão | Onde foi usado | Propósito |
| :--- | :--- | :--- |
| **Singleton** | `config.py` | Garante que as configurações da aplicação (lidas de variáveis de ambiente) sejam carregadas apenas uma vez, economizando recursos e mantendo um ponto de acesso global e consistente. |
| **Facade** | `WeatherFacadeService` | Simplifica a complexidade do processo de obtenção do clima. O cliente (endpoint da API) interage apenas com a fachada, que por sua vez coordena o serviço de geocodificação, o cache e os provedores de clima. |
| **Factory Method** | (Não implementado, mas planejado) | Seria usado para criar instâncias de diferentes provedores de clima (`OpenMeteo`, `AccuWeather`, etc.) sem acoplar o código cliente à implementação concreta de cada provedor. |
| **Decorator** | `RedisCache` | Embora não seja uma implementação formal com `@`, o `RedisCache` atua como um Decorator para os serviços. Ele "envolve" a lógica de busca de dados, adicionando a funcionalidade de cache sem alterar o serviço principal. |

## 🛠️ Tecnologias

### Backend
- **Python 3.11+** - Linguagem principal
- **FastAPI** - Framework web moderno
- **Pydantic** - Validação de dados
- **HTTPX** - Cliente HTTP assíncrono
- **Uvicorn** - Servidor ASGI

### Frontend
- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Lucide React** - Ícones

### Infraestrutura
- **Docker** - Containerização
- **Docker Compose** - Orquestração
- **GitHub Actions** - CI/CD
- **Redis** - Cache em memória

## 📦 Como Executar

### Pré-requisitos
- Docker e Docker Compose
- Git

### 1. Clone o Repositório
```bash
git clone https://github.com/marcelocarramanhos/Weather-Info.git
cd Weather-Info
```

### 2. Crie o Arquivo de Configuração (Opcional)
O projeto já vem com valores padrão. Se precisar sobrescrevê-los, crie um arquivo `.env` na raiz do projeto:
```env
# Exemplo de .env
REDIS_HOST=redis
DEFAULT_WEATHER_PROVIDER=open_meteo
```

### 3. Execute com Docker Compose
Este comando irá construir as imagens do frontend e backend e iniciar os containers.
```bash
docker-compose up --build
```

### 4. Acesse a Aplicação
- **Frontend**: Abra seu navegador e acesse http://localhost:3000
- **Backend (Documentação da API)**: Acesse http://localhost:8000/docs

## 🗺️ Endpoints da API

A documentação completa e interativa da API (gerada pelo Swagger UI) está disponível em `/docs` após iniciar o serviço de backend.

- `POST /weather`: Endpoint principal. Recebe o nome de uma cidade e retorna os dados climáticos.
- `GET /health`: Verifica a saúde da aplicação.