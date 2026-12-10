"""
Phase 1 Scientific Dataset Manifest Builder & Leak-Free Splitter.

Clusters exact SHA-256 duplicates and perceptual dhash near-duplicates (Hamming <= 6)
from the Mulberry Leaf Dataset manifest, constructs a strictly leak-free grouped
stratified 70/15/15 train/val/test split, and audits dataset provenance across all
project data sources (Kaggle Mulberry, YOLO Plant Disease, Yield CSV, Test Fixtures).
"""

import csv
import json
import os
from collections import Counter, defaultdict
from pathlib import Path
from typing import Dict, List, Tuple

import numpy as np
from PIL import Image

BASE_DIR = Path(__file__).resolve().parents[3]
MASTER_MANIFEST_CSV = BASE_DIR / "data" / "metadata" / "mulberry_master_manifest.csv"
SPLITS_OUT_CSV = BASE_DIR / "data" / "metadata" / "mulberry_scientific_splits.csv"
SUMMARY_OUT_JSON = BASE_DIR / "data" / "metadata" / "dataset_validation_summary.json"

COLLECTED_MANIFEST_JSON = BASE_DIR / "backend" / "app" / "data" / "collected_samples" / "manifest.json"
COLLECTED_IMAGES_DIR = BASE_DIR / "backend" / "app" / "data" / "collected_samples" / "images"
SAMPLE_YIELD_CSV = BASE_DIR / "backend" / "app" / "data" / "sample_yield_data.csv"
YOLO_DATA_DIR = BASE_DIR / "SILKMITRA_DATA" / "02_extracted_datasets" / "yolo_plant_disease" / "dataset"

CLASS_MAP = {
    "Disease Free leaves": "Healthy",
    "Leaf Rust": "Leaf Rust",
    "Leaf spot": "Leaf Spot",
}


class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a: int, b: int) -> None:
        ra, rb = self.find(a), self.find(b)
        if ra != rb:
            if ra < rb:
                self.parent[rb] = ra
            else:
                self.parent[ra] = rb


def hamming_hex64(h1: str, h2: str) -> int:
    return (int(h1, 16) ^ int(h2, 16)).bit_count()


def audit_collected_fixtures() -> Dict:
    if not COLLECTED_MANIFEST_JSON.exists():
        return {"exists": False}
    with open(COLLECTED_MANIFEST_JSON, "r", encoding="utf-8") as f:
        rows = json.load(f)
    dims = Counter()
    existing_files = 0
    for row in rows:
        img_path = COLLECTED_IMAGES_DIR / row["filename"]
        if img_path.exists():
            existing_files += 1
            try:
                with Image.open(img_path) as im:
                    dims[f"{im.size[0]}x{im.size[1]}"] += 1
            except Exception:
                dims["unreadable"] += 1
    return {
        "exists": True,
        "manifest_records": len(rows),
        "existing_image_files": existing_files,
        "dimensions_distribution": dict(dims),
        "provenance_classification": "automated_test_fixture (non-authentic synthetic test uploads from pytest/Playwright)",
    }


def audit_yield_csv() -> Dict:
    if not SAMPLE_YIELD_CSV.exists():
        return {"exists": False}
    with open(SAMPLE_YIELD_CSV, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        rows = list(reader)
    breeds = Counter(
        "Bivoltine" if str(r.get("breed_bivoltine", "")).strip() == "1" else "Crossbreed"
        for r in rows
    )
    sources = Counter(r.get("data_source", "unspecified_synthetic_benchmark") for r in rows)
    return {
        "exists": True,
        "total_rows": len(rows),
        "columns": list(rows[0].keys()) if rows else [],
        "breed_counts": dict(breeds),
        "data_source_counts": dict(sources),
        "provenance_classification": "synthetic_benchmark_only (0 verified real-farm records)",
    }


def audit_yolo_dataset() -> Dict:
    if not YOLO_DATA_DIR.exists():
        return {"exists": False}
    split_counts = {}
    for split in ("train", "val", "test"):
        img_dir = YOLO_DATA_DIR / split / "images"
        lbl_dir = YOLO_DATA_DIR / split / "labels"
        n_img = len(list(img_dir.glob("*"))) if img_dir.exists() else 0
        n_lbl = len(list(lbl_dir.glob("*.txt"))) if lbl_dir.exists() else 0
        split_counts[split] = {"images": n_img, "labels": n_lbl}
    return {
        "exists": True,
        "splits": split_counts,
        "total_images": sum(v["images"] for v in split_counts.values()),
        "mulberry_classes_present": 0,
        "provenance_classification": "general_plant_disease_benchmark (PlantDoc-derived 17 non-mulberry classes)",
    }


def build_splits() -> Tuple[List[Dict], Dict]:
    with open(MASTER_MANIFEST_CSV, "r", encoding="utf-8") as f:
        rows = list(csv.DictReader(f))

    # Deterministic sort by rel_path before deduplication
    rows.sort(key=lambda r: r["rel_path"])

    seen_sha: Dict[str, int] = {}
    unique_rows: List[Dict] = []
    exact_dup_rows: List[Dict] = []

    for idx, row in enumerate(rows):
        row["target_class"] = CLASS_MAP.get(row["class"], row["class"])
        sha = row["sha256"]
        if sha in seen_sha:
            row["is_exact_duplicate"] = True
            row["duplicate_of_rel_path"] = rows[seen_sha[sha]]["rel_path"]
            exact_dup_rows.append(row)
        else:
            seen_sha[sha] = idx
            row["is_exact_duplicate"] = False
            row["duplicate_of_rel_path"] = ""
            unique_rows.append(row)

    # Perceptual near-duplicate clustering (dhash hamming <= 6 within or across classes)
    n = len(unique_rows)
    uf = UnionFind(n)
    dhash_ints = [int(r["dhash"], 16) for r in unique_rows]
    near_dup_edges = 0
    cross_class_near_dup_edges = 0

    for i in range(n):
        hi = dhash_ints[i]
        ci = unique_rows[i]["target_class"]
        for j in range(i + 1, n):
            dist = (hi ^ dhash_ints[j]).bit_count()
            if dist <= 6:
                uf.union(i, j)
                near_dup_edges += 1
                if ci != unique_rows[j]["target_class"]:
                    cross_class_near_dup_edges += 1

    # Map root -> cluster_id and compute cluster sizes
    root_to_indices: Dict[int, List[int]] = defaultdict(list)
    for i in range(n):
        root_to_indices[uf.find(i)].append(i)

    # Assign clean sequential cluster IDs
    sorted_roots = sorted(root_to_indices.keys())
    root_to_cid = {r: f"GRP_{k:04d}" for k, r in enumerate(sorted_roots)}

    # Check if any cluster spans multiple classes (should be rare or 0)
    multi_class_clusters = 0
    cluster_items = []
    for r in sorted_roots:
        idxs = root_to_indices[r]
        cls_counter = Counter(unique_rows[i]["target_class"] for i in idxs)
        if len(cls_counter) > 1:
            multi_class_clusters += 1
        majority_class = cls_counter.most_common(1)[0][0]
        cluster_items.append((r, root_to_cid[r], majority_class, len(idxs), idxs))

    # Deterministic greedy stratified grouped 70 / 15 / 15 assignment
    # Target counts per class across all unique images
    class_totals = Counter(r["target_class"] for r in unique_rows)
    split_ratios = {"train": 0.70, "val": 0.15, "test": 0.15}
    class_split_counts = {c: {"train": 0, "val": 0, "test": 0} for c in class_totals}
    split_totals = {"train": 0, "val": 0, "test": 0}

    # Sort larger clusters first so multi-image bursts pack cleanly without distorting test/val targets
    rng = np.random.RandomState(42)
    cluster_items_shuffled = list(cluster_items)
    rng.shuffle(cluster_items_shuffled)
    cluster_items_shuffled.sort(key=lambda item: (-item[3], item[1]))

    cluster_split: Dict[int, str] = {}
    for r, cid, maj_cls, size, idxs in cluster_items_shuffled:
        best_split = None
        best_deficit = -1e9
        for sp, ratio in split_ratios.items():
            target_for_cls = class_totals[maj_cls] * ratio
            current_for_cls = class_split_counts[maj_cls][sp]
            # Normalized deficit encourages tight 70/15/15 proportions per class
            deficit = (target_for_cls - current_for_cls) / max(target_for_cls, 1.0)
            if deficit > best_deficit:
                best_deficit = deficit
                best_split = sp
        cluster_split[r] = best_split
        for i in idxs:
            c = unique_rows[i]["target_class"]
            class_split_counts[c][best_split] += 1
            split_totals[best_split] += 1

    # Annotate unique rows
    for i, row in enumerate(unique_rows):
        root = uf.find(i)
        row["cluster_id"] = root_to_cid[root]
        row["cluster_size"] = len(root_to_indices[root])
        row["split"] = cluster_split[root]
        row["provenance_category"] = "authentic_kaggle_mulberry_bsdb"

    for row in exact_dup_rows:
        row["cluster_id"] = "EXACT_SHA256_DUP"
        row["cluster_size"] = 0
        row["split"] = "excluded_duplicate"
        row["provenance_category"] = "exact_duplicate_excluded"

    all_annotated = unique_rows + exact_dup_rows
    all_annotated.sort(key=lambda r: r["rel_path"])

    # Verify zero SHA256 or dhash<=6 cross-split leakage among unique train/val/test
    split_dhashes = {"train": [], "val": [], "test": []}
    for i, r in enumerate(unique_rows):
        split_dhashes[r["split"]].append((dhash_ints[i], r["sha256"]))

    cross_split_sha = 0
    cross_split_dhash6 = 0
    split_pairs = [("train", "val"), ("train", "test"), ("val", "test")]
    for sp1, sp2 in split_pairs:
        shas1 = {x[1] for x in split_dhashes[sp1]}
        shas2 = {x[1] for x in split_dhashes[sp2]}
        cross_split_sha += len(shas1 & shas2)
        for h1, _ in split_dhashes[sp1]:
            for h2, _ in split_dhashes[sp2]:
                if (h1 ^ h2).bit_count() <= 6:
                    cross_split_dhash6 += 1

    cluster_size_dist = Counter(len(v) for v in root_to_indices.values())

    summary = {
        "kaggle_mulberry_raw_images": len(rows),
        "kaggle_mulberry_exact_duplicates_excluded": len(exact_dup_rows),
        "kaggle_mulberry_unique_images": len(unique_rows),
        "near_duplicate_threshold_dhash_hamming": 6,
        "near_duplicate_edges_found": near_dup_edges,
        "cross_class_near_duplicate_edges": cross_class_near_dup_edges,
        "total_grouped_clusters": len(sorted_roots),
        "multi_image_clusters": sum(1 for v in root_to_indices.values() if len(v) > 1),
        "cluster_size_distribution": {str(k): v for k, v in sorted(cluster_size_dist.items())},
        "multi_class_clusters": multi_class_clusters,
        "split_totals": split_totals,
        "class_split_distribution": class_split_counts,
        "leakage_verification": {
            "cross_split_exact_sha256_overlap": cross_split_sha,
            "cross_split_near_duplicate_dhash_le_6": cross_split_dhash6,
            "leak_free_verified": (cross_split_sha == 0 and cross_split_dhash6 == 0),
        },
        "other_project_datasets": {
            "collected_samples_fixtures": audit_collected_fixtures(),
            "yield_benchmark_csv": audit_yield_csv(),
            "yolo_general_plant_dataset": audit_yolo_dataset(),
        },
    }
    return all_annotated, summary


def main():
    os.makedirs(SPLITS_OUT_CSV.parent, exist_ok=True)
    annotated, summary = build_splits()

    fieldnames = [
        "filename",
        "class",
        "target_class",
        "rel_path",
        "sha256",
        "dhash",
        "ahash",
        "width",
        "height",
        "mode",
        "brightness",
        "contrast",
        "blur_score",
        "is_augmented",
        "is_corrupt",
        "is_exact_duplicate",
        "duplicate_of_rel_path",
        "cluster_id",
        "cluster_size",
        "split",
        "provenance_category",
    ]

    with open(SPLITS_OUT_CSV, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        for row in annotated:
            writer.writerow({k: row.get(k, "") for k in fieldnames})

    with open(SUMMARY_OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2)

    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
