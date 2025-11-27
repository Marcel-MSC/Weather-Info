# 🌱 Cana Weather

[![Python](https://img.shields.io/badge/Python-3.11+-blue.svg)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104-green.svg)](https://fastapi.tiangolo.com)
[![Next.js](https://img.shields.io/badge/Next.js-14.0-black.svg)](https://nextjs.org)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Sistema de monitoramento climático inteligente para produtores de cana-de-açúcar, desenvolvido com arquitetura moderna e padrões de design avançados.

## 🚀 Funcionalidades

- **🌤️ Previsão do Tempo em Tempo Real** - Dados precisos para agricultura
- **⚠️ Alertas Inteligentes** - Sistema baseado em Observer Pattern
- **📱 Interface Moderna** - Design responsivo com Tailwind CSS
- **🏗️ Arquitetura Escalável** - Microsserviços com Docker
- **🎯 Padrões Avançados** - Factory, Decorator, Command, Adapter e mais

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

## 📦 Instalação

### Pré-requisitos
- Docker e Docker Compose
- Git

### Execução com Docker
```bash
# Clone o repositório
git clone https://github.com/seu-usuario/cana-weather.git
cd cana-weather

# Execute a aplicação
docker-compose up --build