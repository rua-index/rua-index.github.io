# RUA-Index Homepage (`rua-index.github.io`)

Official landing page for **[RUA-Index](https://github.com/rua-index)**, the open community index for **Robot-Use Agents (RUA)**: **Data**, **Environments**, and **Models**.

- **Data · [ShareRUA](https://github.com/rua-index/ShareRUA)** (Active): [Live Data Hub](https://rua-index.github.io/ShareRUA/) · [Hugging Face `shareRUA`](https://huggingface.co/shareRUA)
- **Env Hub** (Coming Soon): Real2Sim digital twins, interactive robot scenes, physical environment assets
- **Model Hub** (Coming Soon): open RUA models, baselines, and reproducible evaluation tracks

## Statistics & Accounting Rules

All numbers on the homepage are derived directly from verified community submissions in ShareRUA (`catalog.json`, excluding the built-in example dataset and superseded entries):

| Metric | Current Snapshot | How It Is Counted |
| --- | ---: | --- |
| **Verified Datasets** (`已验证数据集`) | **52** | `summary.community_datasets` in ShareRUA `catalog.json` (all merged `PASS` community contributions). |
| **Collected Robots & Simulators** (`已收集真机与仿真场景`) | **55** | **7 real-robot platforms** (`AgileX Piper`, `RoboCurve`, `SmartMore B3`, `YAM Bimanual`, `Franka GELLO`, `DROID Franka`, `RAX Franka & RB-Y1`) + **48 distinct simulation suites** across manipulation, humanoid/dexterous control, continuous navigation (`VLN-CE`), and safety. For `sample_verified` external adapters, individual scene cards display their underlying dataset volume (`declared_total_episodes`). |
| **Multi-Turn Trajectories** (`多轮交互轨迹`) | **56,613** | `summary.community_episodes`, summed across all 52 community datasets (`1,690` real-robot + `54,923` simulation/custom verified trajectories; plus `15,363` declared external adapter episodes). |
| **Supervised Decision Turns** (`有效监督轮次`) | **2.45M** | `summary.community_supervised_turns` (`2,448,074` supervised assistant turns across `2,581,055` synced frames). |
| **Multimodal Tokens** (`多模态 Tokens`) | **~2.59B** | Same formula as ShareRUA Portal: `sum(images * 256 + supervised_turns * (avg_rationale_words * 1.35 + 80))` across all 52 verified community datasets (`2,587,070,793` estimated tokens). |

## Live Sync with ShareRUA

When deployed on GitHub Pages at `https://rua-index.github.io/`, `index.html` automatically fetches live same-origin statistics, telemetry breakdowns (Origin / CoT / Turns), and dataset counts from `./ShareRUA/data/catalog.json`, with `data/fallback-snapshot.js` as an instant zero-flicker fallback.

## Citation

If you find ShareRUA helpful in your research, you are welcome to cite it (along with the original dataset source when applicable):

```bibtex
@misc{sharerua2026,
  title        = {ShareRUA: An Open Community Trajectory Hub for Robot-Use Agents},
  author       = {{RUA-Index Community}},
  year         = {2026},
  howpublished = {\url{https://rua-index.github.io/}}
}
```

## Local Preview

```bash
python3 -m http.server 8766 --bind 127.0.0.1
```

Open `http://127.0.0.1:8766/` in your browser. If the ShareRUA portal is also served locally on `http://127.0.0.1:8765/`, links connect to it automatically.
