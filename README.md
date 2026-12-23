# RUA-Index Homepage (`rua-index.github.io`)

Official landing page for **[RUA-Index](https://github.com/rua-index)**, the open community index for **Robot-Use Agents (RUA)**: **Data**, **Environments**, and **Models**.

- **Data · [ShareRUA](https://github.com/rua-index/ShareRUA)** (Active): [Live Data Hub](https://rua-index.github.io/ShareRUA/) · [Hugging Face `shareRUA`](https://huggingface.co/shareRUA)
- **Env Hub** (Coming Soon): robot harnesses, simulation & real-robot benchmarks, evaluation protocols
- **Model Hub** (Coming Soon): open RUA models, baselines, and reproducible evaluation tracks

## Statistics & Accounting Rules

All numbers on the homepage are derived directly from verified community submissions in ShareRUA (`catalog.json`, excluding the built-in example dataset and superseded entries):

| Metric | Current Snapshot | How It Is Counted |
| --- | ---: | --- |
| **Verified Datasets** (`已验证数据集`) | **34** | `summary.community_datasets` in ShareRUA `catalog.json` (all merged `PASS` community contributions). |
| **Collected Robots & Simulators** (`已收集真机与仿真场景`) | **48** | **5 real-robot platforms** (`AgileX Piper`, `SmartMore B3`, `Franka GELLO`, `YAM Bimanual`, `DROID Franka`) + **43 distinct simulation suites** after unpacking multi-benchmark submissions (**OpenETA**: 7 suites, `20,700` eps from `manifest.json`; **Embodied First Exam / EFE**: 32 suites across 47 simulated embodiments, `12,129` eps from `validation_report.json`) and merging overlapping suites (`LIBERO`, `RoboDojo`, `RoboCasa 365`, `RoboTwin 2.0`). The sum of all 48 tiles equals **50,409 episodes** exactly. |
| **Multi-Turn Trajectories** (`多轮交互轨迹`) | **50,409** | `summary.community_episodes`, summed across all 34 community datasets (0 double-counting; includes `1,675` real-robot episodes). |
| **Supervised Decision Turns** (`有效监督轮次`) | **2.34M** | `summary.community_supervised_turns` (`2,335,441` supervised assistant turns across `2,261,512` synced frames). |
| **Multimodal Tokens** (`多模态 Tokens`) | **~2.48B** | Same formula as ShareRUA Portal: `sum(images * 256 + supervised_turns * (avg_rationale_words * 1.35 + 80))` across all 34 verified community datasets (`2,483,849,409` estimated tokens). |

> **Why 48 instead of the earlier 20?**
> Previously, multi-benchmark datasets (`OpenETA` and `Embodied First Exam`) were each collapsed into a single "Multi-Bench" collection card, hiding 30+ collected benchmarks (`BEHAVIOR-1K`, `RLBench`, `LIBERO-Pro`, `LIBERO-Long`, `HumanoidBench`, `DexHand`, `DexToolBench`, `MyoSuite`, `RoboARCade`, `Embodied Olympics`, `RoboPaint`, `BiGym 2.0`, `EmbodiedSWE`, `RoboLab`, `MetaWorld+`, `MuJoCo Playground`, `Embodied Safety Exam`, etc.). Unpacking them gives an accurate view of actual collected robot & benchmark breadth while preserving the exact episode total (`50,409`).

## Live Sync with ShareRUA

When deployed on GitHub Pages at `https://rua-index.github.io/`, `index.html` automatically fetches live same-origin statistics, telemetry breakdowns (Origin / CoT / Turns & Embodiments), and the participating labs roster from `./ShareRUA/data/catalog.json`, with `data/fallback-snapshot.js` as an instant zero-flicker fallback.

## Local Preview

```bash
python3 -m http.server 8766 --bind 127.0.0.1
```

Open `http://127.0.0.1:8766/` in your browser. If the ShareRUA portal is also served locally on `http://127.0.0.1:8765/`, links and live catalog hydration connect to it automatically.
