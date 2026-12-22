# RUA-Index Homepage (`rua-index.github.io`)

Official landing page for **[RUA-Index](https://github.com/rua-index)** — the open community index for **Robot-Use Agents (RUA)**: **Data**, **Environments**, and **Models**.

- **Phase 1 (Active)**: **Data** via **[ShareRUA](https://github.com/rua-index/ShareRUA)** ([Live Data Hub](https://rua-index.github.io/ShareRUA/) · [Hugging Face `shareRUA`](https://huggingface.co/shareRUA))
- **Phase 2 (Coming Soon)**: **Env Hub** (robot harnesses, simulation & real-robot benchmarks, evaluation protocols)
- **Phase 3 (Coming Soon)**: **Model Hub** (open RUA models, baselines, and reproducible evaluation tracks)

## Live Sync with ShareRUA

When deployed on GitHub Pages at `https://rua-index.github.io/`, `index.html` automatically fetches live same-origin statistics and the participating labs roster from `/ShareRUA/data/catalog.json`, with `data/fallback-snapshot.js` as an instant zero-flicker fallback.

## Local Preview

```bash
python3 -m http.server 8766 --bind 127.0.0.1
```

Open `http://127.0.0.1:8766/` in your browser. If the ShareRUA portal is also served locally on `http://127.0.0.1:8765/`, links and the embedded 5-robot trajectory viewer connect to it automatically.
