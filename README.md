# The Creator

The Creator is a generic AI software development agent. Its intended capabilities include understanding project requirements, researching options, planning work, changing files, running commands, building and testing software, requesting approval for consequential operations, and maintaining context across projects.

The project is language and application agnostic. This repository contains only the initial development scaffold; the agent is not implemented yet.

## Requirements

- Node.js 22 or newer
- npm

## Setup

```sh
npm install
```

Copy `.env.example` to `.env` and add an OpenAI API key when provider integration is introduced. Do not commit `.env` or credentials.

## Development

```sh
npm run dev
npm run build
npm test
```
