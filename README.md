# Truck

Monorepo using Concurrently, NestJS, and Expo to build and manage backend and frontend projects.

## Installation

1. Clone the repository.
2. Install the dependencies by running the following command:

```bash
yarn config set workspaces-experimental true
yarn install
```

## Usage

### Development

To start the development server, run the following command:

```bash
npx concurrently --raw "yarn workspace api start" "yarn workspace front start"

or to run projects by separate:
npx expo start -c    -----------------------to frontend
npm run start        -----------------------to backend
```

This will use Turbo to run the development environment.

### Build

To build the project, run the following command:

```bash
yarn run build
```

This will use Concurrently to build the project.
