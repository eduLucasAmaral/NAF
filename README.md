# NAF UNIVALI - Protótipo React Native

Aplicativo desenvolvido em **React Native** para o projeto **NAF UNIVALI (Núcleo de Apoio Contábil e Fiscal)**.

O sistema simula o fluxo de atendimento do NAF, permitindo diferentes perfis de acesso e gerenciamento das solicitações de atendimento.

---

## Funcionalidades

- Login com autenticação simulada
- Seleção de perfil de usuário
- Dashboard do estudante NAF
- Fila de atendimentos
- Detalhes da solicitação
- Atualização de status do atendimento
- Registro de orientações ao cidadão
- Área de materiais de capacitação
- Fluxo do solicitante (Cidadão, MEI, OSC e Produtor Rural)

---

## Credenciais de teste

### Usuário NAF (Estudante/Professor)

**E-mail**

```text
estudante.naf@univali.br
```

**Senha**

```text
naf123
```

---

### Solicitante (MEI)

**E-mail**

```text
mei.silva@email.com
```

**Senha**

```text
mei123
```

---

Qualquer outra combinação de e-mail e senha retornará:

```text
Credenciais inválidas para o protótipo.
```

---

## Estrutura do projeto

```text
NAF_01/
│
├── android/
├── ios/
├── src/
│   ├── components/
│   ├── models/
│   ├── navigation/
│   ├── repository/
│   ├── screens/
│   ├── services/
│   ├── styles/
│   └── utils/
│
├── App.tsx
├── package.json
└── README.md
```

---

## Tecnologias utilizadas

- React Native
- TypeScript
- React Navigation
- Android SDK
- Gradle

---

## Pré-requisitos

Antes de executar o projeto, instale:

- Node.js (LTS)
- Android Studio
- Android SDK (API 36 ou superior)
- JDK 17 (recomendado)
- Emulador Android ou dispositivo físico

---

## Instalação

Clone o repositório e instale as dependências:

```bash
npm install
```

---

## Executando o projeto

### 1. Inicie o Metro Bundler

```bash
npm start
```

ou

```bash
npx react-native start
```

---

### 2. Em outro terminal, execute o aplicativo

```bash
npx react-native run-android
```

---

## Estrutura das telas

- Login
- Seleção de Perfil
- Dashboard NAF
- Fila de Atendimentos
- Detalhes da Solicitação
- Capacitação
- Fluxo do Solicitante

---

## Observações

Este projeto é um **protótipo acadêmico** desenvolvido para demonstrar o fluxo de atendimento do NAF UNIVALI.

Os dados utilizados são simulados e armazenados localmente, não havendo integração com banco de dados ou APIs externas.

---

## Desenvolvido para

**Universidade do Vale do Itajaí (UNIVALI)**

Projeto de Extensão – **NAF (Núcleo de Apoio Contábil e Fiscal)**