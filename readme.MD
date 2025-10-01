# Sistema de Gerenciamento de Alunos (Projeto Acadêmico)

> **Aviso:** Este projeto foi desenvolvido como trabalho acadêmico para faculdade, com objetivo de apresentar conhecimentos em desenvolvimento web full-stack.

Um sistema completo e seguro para gerenciamento de informações de alunos, desenvolvido com Next.js, Supabase e Tailwind CSS.

## 🔗 Acesso ao Sistema

**[Acessar Sistema de Gerenciamento de Alunos](https://v0-student-management-system-r6.vercel.app)**

## 📋 Sobre o Projeto

O Sistema de Gerenciamento de Alunos é uma aplicação web moderna que permite aos usuários cadastrar, visualizar, editar e excluir informações de alunos de forma simples e intuitiva. Cada usuário possui seu próprio espaço privado, garantindo que apenas ele tenha acesso aos dados dos alunos que cadastrou.

## ✨ Funcionalidades Principais

### 🔐 Autenticação Segura
- **Cadastro de Usuários**: Sistema completo de registro com validação de e-mail
- **Confirmação por E-mail**: Após o cadastro, o usuário recebe um e-mail de confirmação para ativar sua conta
- **Login Seguro**: Autenticação com e-mail e senha
- **Proteção de Rotas**: Apenas usuários autenticados podem acessar o dashboard

### 👥 Gerenciamento de Alunos
- **Adicionar Alunos**: Cadastre novos alunos com informações completas (nome, e-mail, idade e série)
- **Visualizar Lista**: Veja todos os alunos cadastrados em uma tabela organizada e responsiva
- **Editar Informações**: Atualize os dados dos alunos a qualquer momento
- **Excluir Registros**: Remova alunos do sistema com confirmação de segurança
- **Dados Privados**: Cada usuário visualiza apenas os alunos que ele mesmo cadastrou

### 🎨 Interface Moderna
- Design limpo e profissional
- Totalmente responsivo (funciona em desktop, tablet e mobile)
- Feedback visual para todas as ações
- Diálogos intuitivos para adicionar, editar e excluir alunos

## 🛡️ Segurança

O sistema implementa as melhores práticas de segurança:

- **Row Level Security (RLS)**: Políticas de segurança no nível do banco de dados garantem que usuários só acessem seus próprios dados
- **Autenticação Supabase**: Sistema robusto de autenticação com tokens JWT
- **Middleware de Proteção**: Rotas protegidas automaticamente redirecionam usuários não autenticados
- **Validação de Dados**: Todas as entradas são validadas antes de serem processadas

## 🚀 Tecnologias Utilizadas

- **Next.js 15**: Framework React com App Router para aplicações modernas
- **Supabase**: Backend-as-a-Service para autenticação e banco de dados PostgreSQL
- **Tailwind CSS v4**: Framework CSS utilitário para estilização
- **shadcn/ui**: Componentes de UI acessíveis e customizáveis
- **TypeScript**: Tipagem estática para maior segurança no código

## 📱 Como Usar

1. **Acesse o sistema** através do link acima
2. **Crie uma conta** na página de cadastro
3. **Confirme seu e-mail** clicando no link recebido
4. **Faça login** com suas credenciais
5. **Gerencie seus alunos** através do dashboard intuitivo

## 📊 Estrutura de Dados

Cada aluno cadastrado contém as seguintes informações:

- **Nome**: Nome completo do aluno
- **E-mail**: Endereço de e-mail para contato
- **Idade**: Idade do aluno
- **Série**: Série/ano escolar em que o aluno está matriculado

## 🎯 Casos de Uso

Este sistema é ideal para:

- Professores que desejam organizar informações de seus alunos
- Coordenadores pedagógicos que precisam gerenciar turmas
- Tutores particulares que atendem múltiplos alunos
- Pequenas instituições de ensino que necessitam de um sistema simples e eficaz

## 📄 Licença

Este projeto foi desenvolvido como uma demonstração acadêmica de aplicação full-stack moderna com autenticação e CRUD completo.
