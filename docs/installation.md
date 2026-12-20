# Installation

## Prerequisites

- Node.js 22.22.3 or newer
- pnpm 9 or newer
- Git

Xirang currently runs from source. It does not publish an npm package.

## Build From Source

```bash
git clone https://github.com/cp-yu/xirang.git
cd xirang
pnpm install --frozen-lockfile
pnpm build
node bin/xirang.js --version
```

For local command access, invoke the repository binary directly or link the built root package with the package manager used by your environment.

## Set Up A Project

```bash
cd your-project
/path/to/xirang/bin/xirang.js setup --tools all
```

Setup creates `.xirang/` and installs managed workflow skills for the selected agent tools.

See [Getting Started](getting-started.md) for the workflow and [Supported Tools](supported-tools.md) for agent-specific skill locations.
