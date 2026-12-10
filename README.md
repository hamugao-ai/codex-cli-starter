# Hamugao AI + Codex CLI Starter

Run [Codex CLI](https://hamugao.com/integrations/codex-cli) on **Hamugao 2 Fulgor**, **Hamugao 1 Pro**, and **Hamugao 1 Flash** over Hamugao's native OpenAI Responses endpoint (`https://hamugao.com/api/v1/responses`) with **1M context**, **90% automatic prefix caching**, **Zero Data Retention**, and prepaid non-expiring API credits starting at `$15`.

- **Full Integration Guide:** https://hamugao.com/integrations/codex-cli
- **Create an API Key (`hmg-live-...`):** https://hamugao.com/platform/console
- **API Documentation:** https://hamugao.com/docs#cli-integrations

## Quick Start

1. Copy `config.toml.example` into `~/.codex/config.toml`:
```toml
model = "hamugao-2-fulgor"
model_provider = "hamugao"

[model_providers.hamugao]
name = "Hamugao AI"
base_url = "https://hamugao.com/api/v1"
env_key = "HAMUGAO_API_KEY"
wire_api = "responses"
```

2. Export your API key and launch Codex CLI:
```bash
# macOS / Linux
export HAMUGAO_API_KEY="hmg-live-YOUR_API_KEY"
codex

# Windows PowerShell
$env:HAMUGAO_API_KEY = "hmg-live-YOUR_API_KEY"
codex
```

## Verify Your Key (`verify.mjs`)
```bash
HAMUGAO_API_KEY="hmg-live-YOUR_API_KEY" node verify.mjs
```

## Model Pricing (Per 1M Tokens · Prepaid API Credits)

| Model | Input | Cached Input (90% off) | Output | Max Output |
|---|---:|---:|---:|---:|
| `hamugao-1-flash` | `$1.00` | `$0.10` | `$4.00` | 8K |
| `hamugao-1-pro` | `$2.00` | `$0.20` | `$8.00` | 8K |
| `hamugao-2-fulgor` | `$3.50` | `$0.35` | `$14.00` | 64K |

## Links
- https://hamugao.com
- https://hamugao.com/pricing
- https://hamugao.com/integrations
- https://hamugao.com/security
