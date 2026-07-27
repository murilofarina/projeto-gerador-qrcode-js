# Projeto Gerador de QR Code e Senha

## Objetivo

Este projeto foi criado como uma prática de desenvolvimento em JavaScript para consolidar conceitos de modularização, organização de código e separação de responsabilidades.

A ideia principal é oferecer duas ferramentas simples no terminal:

- geração de QR Code a partir de links;
- criação de senhas aleatórias com regras configuráveis.

## O que esse projeto ensina

Durante a implementação, o projeto explora alguns conceitos importantes:

- Modularização: o código foi dividido em módulos menores para facilitar leitura e manutenção.
- Organização de código: cada responsabilidade ficou em um arquivo específico.
- Reuso de lógica: as operações de cada serviço foram encapsuladas em funções reutilizáveis.
- Separação entre entrada e processamento: o ponto de entrada da aplicação controla o fluxo, enquanto os serviços executam as regras de negócio.

## Arquitetura do projeto

A estrutura do projeto está organizada da seguinte forma:

```text
src/
├── index.js
├── prompts-schema/
│   ├── schema-main.js
│   └── schema-qrcode.js
└── services/
    ├── password/
    │   ├── create.js
    │   ├── handle.js
    │   └── utils/
    │       └── permitted-characters.js
    └── qr-code/
        ├── create.js
        └── handle.js
```

## Fluxo de funcionamento

1. O arquivo `src/index.js` é o ponto de entrada da aplicação.
2. Ele exibe um menu no terminal para escolher entre as funcionalidades disponíveis.
3. A partir da escolha do usuário, a aplicação chama o serviço correspondente.
4. O módulo de QR Code recebe um link e gera a representação visual do código no terminal.
5. O módulo de senha monta uma senha aleatória a partir de caracteres permitidos, configurados via variáveis de ambiente.

## Organização e modularização

O projeto foi pensado para deixar a lógica bem distribuída:

- `src/index.js`: controla o fluxo principal e a interação inicial com o usuário.
- `src/prompts-schema/`: define os formulários interativos do terminal.
- `src/services/qr-code/`: concentra tudo relacionado à geração de QR Code.
- `src/services/password/`: concentra tudo relacionado à criação de senhas.

Essa divisão torna o projeto mais limpo, facilita futuras alterações e ajuda na compreensão do código.

## Como executar

1. Instale as dependências:

```bash
npm install
```

2. Configure as variáveis de ambiente no arquivo `.env`.

3. Execute a aplicação:

```bash
npm start
```

## Conclusão

Embora seja um projeto simples, ele representa uma boa prática para entender como estruturar aplicações JavaScript de forma mais limpa, reutilizável e modular. O objetivo principal não é apenas "fazer funcionar", mas aprender a organizar o código de maneira mais profissional e sustentável.
