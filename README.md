# Polish Business Registry MCP Server & Open API (KRS, CEIDG, VAT, CRBR, BZP, KNF, CIT)

[![MCP Remote](https://img.shields.io/badge/MCP-Streamable%20HTTP-5b21d6)](https://ranking.cleanwhale.pl/mcp)
[![OpenAPI 3.1](https://img.shields.io/badge/OpenAPI-3.1-0f7645)](https://ranking.cleanwhale.pl/openapi.json)
[![Auth](https://img.shields.io/badge/Auth-None%20%28Free%20Public%29-2563eb)](https://ranking.cleanwhale.pl/api-docs)

Free, zero-auth remote **Model Context Protocol (MCP)** server and **Open REST API v1** for querying **1.7+ million Polish companies** across official public registries — hosted by [CleanWhale Ranking](https://ranking.cleanwhale.pl).

- **Remote MCP Endpoint (Streamable HTTP / JSON-RPC 2.0):** `https://ranking.cleanwhale.pl/mcp`
- **MCP Manifest:** `https://ranking.cleanwhale.pl/.well-known/mcp.json`
- **OpenAPI 3.1 Specification:** `https://ranking.cleanwhale.pl/openapi.json`
- **REST API Base URL:** `https://ranking.cleanwhale.pl/api/v1`
- **Interactive Docs:** `https://ranking.cleanwhale.pl/api-docs`
- **LLM Guide (`llms.txt`):** `https://ranking.cleanwhale.pl/llms.txt`

---

## Coverage (Live Official Polish Registries)

| Source | Coverage |
|---|---|
| **KRS** (National Court Register) | ~802,000 companies (`sp. z o.o.`, `S.A.`, foundations, associations) |
| **CEIDG** (Sole Proprietorships / JDG) | ~905,000 active businesses |
| **MF White List VAT** (`wl-api.mf.gov.pl`) | Active/exempt VAT status, restoration flags, verified bank account counts |
| **CRBR** (Ultimate Beneficial Owners) | 40,600+ companies (100% GDPR/RODO-safe: PESEL & DOB strictly stripped) |
| **MF CIT** (Ministry of Finance Tax Disclosures) | 10,800+ large taxpayers (2020–2025 revenues, costs, income, CIT due) |
| **BZP** (Public Procurement Awards) | 210,000+ won public tenders |
| **KNF** (Financial Supervision Authority) | 327 public warnings |
| **Sanctions** (MSWiA / EU / UN) | Active sanctions screening |
| **Tailwind Score** | Live review reliability & 1–2★ complaint rate proxy |

---

## Quick Setup (Zero Auth, Remote URL)

### Claude Desktop / Cursor / Windsurf / Cline

Add this to your MCP config (`claude_desktop_config.json`, `.cursor/mcp.json`, or `mcp_config.json`):

```json
{
  "mcpServers": {
    "polish-business-registry": {
      "url": "https://ranking.cleanwhale.pl/mcp"
    }
  }
}
```

### Claude Code CLI

```bash
claude mcp add --transport http polish-business-registry https://ranking.cleanwhale.pl/mcp
```

### Test with `curl`

```bash
curl -sS -X POST https://ranking.cleanwhale.pl/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "check_company_risk",
      "arguments": { "id": "0000868230" }
    }
  }'
```

---

## Available MCP Tools (9)

1. `search_companies` — Search Polish KRS companies and CEIDG sole proprietorships by name, NIP, KRS, REGON, or city.
2. `get_company_profile` — Full due-diligence profile by KRS or NIP (KRS, VAT, CRBR beneficiaries without PESEL/DOB, MF CIT financials, BZP tenders, SAOS judgments, patents, filings, KNF/sanctions).
3. `get_jdg_profile` — Sole proprietorship (CEIDG / JDG) profile by 10-digit NIP.
4. `check_company_risk` — Rapid KYB risk screening (KNF warnings, MSWiA/EU/UN sanctions, KRS arrears/liquidation/bankruptcy sections 4–6, VAT status, filing delays).
5. `get_tailwind_score` — Live customer review reliability score (`0–100`, grade, 1–2★ Issue Rate, 3-month pulse) via Tailwind Score.
6. `list_top_cit_companies` — Top Polish companies ranked by revenue/profit/CIT tax (MF CIT 2020–2025).
7. `list_new_companies` — Newly registered Polish companies (KRS & CEIDG 2026), filterable by city.
8. `list_bzp_winners` — Top public procurement winners from Biuletyn Zamówień Publicznych.
9. `list_knf_warnings` — Official KNF public warnings list (filterable by name/NIP/KRS).

### MCP Resources (2)
- `cleanwhale://stats` — Live registry coverage statistics
- `cleanwhale://sources` — Official government data sources & update cadence

---

## Open REST API v1 Examples

No API key required (CORS `*`, rate limit 60 req/min per IP):

```bash
# Live registry stats
curl https://ranking.cleanwhale.pl/api/v1/stats

# Search companies by name, NIP, or KRS
curl "https://ranking.cleanwhale.pl/api/v1/search?q=clean+whale&limit=5"

# Full company dossier (by KRS or NIP)
curl https://ranking.cleanwhale.pl/api/v1/company/0000868230

# Rapid KYB risk check
curl https://ranking.cleanwhale.pl/api/v1/risk/0000868230

# Sole proprietorship (CEIDG / JDG)
curl https://ranking.cleanwhale.pl/api/v1/jdg/5252840864

# Top CIT taxpayers 2025
curl "https://ranking.cleanwhale.pl/api/v1/rankings/cit?year=2025&limit=10"
```

---

## Privacy & Compliance

- Built exclusively from official public Polish government registries.
- **GDPR / RODO compliant:** personal identifiers (`PESEL`, dates of birth) are never stored or returned in any REST or MCP response.
- **No scraped Google reviews stored:** Tailwind Score metrics are proxied live on demand.

## License

MIT — maintained by [CleanWhale Ranking](https://ranking.cleanwhale.pl).
