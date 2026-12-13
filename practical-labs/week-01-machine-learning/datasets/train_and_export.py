"""Fit depth variants on train, select on validation, evaluate once on test."""
import json
from pathlib import Path

import numpy as np
from sklearn.metrics import accuracy_score, confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

from generate_attendance import CATEGORIES, FIELDS, write_dataset


def train(csv_path):
    data = np.loadtxt(csv_path, delimiter=",", skiprows=1, dtype=np.int64)
    X, y = data[:, :-1], data[:, -1]
    train_ids, held_ids = train_test_split(
        np.arange(len(y)), test_size=0.4, stratify=y, random_state=42
    )
    validation_ids, test_ids = train_test_split(
        held_ids, test_size=0.5, stratify=y[held_ids], random_state=42
    )
    # Category IDs are an intentional teaching simplification. The split
    # threshold groups categories by their encoding, which has no natural order.
    models = {}
    depth_scores = []
    for depth in (1, 2, 3, 4, 5, 6, 8, 12, None):
        model = DecisionTreeClassifier(max_depth=depth, random_state=42)
        model.fit(X[train_ids], y[train_ids])
        models[depth] = model
        depth_scores.append({
            "depth": depth,
            "actualDepth": model.get_depth(),
            "training": model.score(X[train_ids], y[train_ids]),
            "validation": model.score(X[validation_ids], y[validation_ids]),
        })
    # max retains the first result on ties, preferring the shallower candidate.
    chosen = max(depth_scores, key=lambda row: row["validation"])
    model = models[chosen["depth"]]
    predicted = model.predict(X[test_ids])
    tn, fp, fn, tp = confusion_matrix(y[test_ids], predicted, labels=[0, 1]).ravel()
    majority = int(np.bincount(y[train_ids]).argmax())
    tree = model.tree_
    nodes = []
    for i in range(tree.node_count):
        node = {
            "id": i,
            "left": int(tree.children_left[i]),
            "right": int(tree.children_right[i]),
            "feature": int(tree.feature[i]),
            "threshold": float(tree.threshold[i]),
        }
        counts = np.rint(tree.value[i, 0] * tree.weighted_n_node_samples[i]).astype(int)
        node.update(no=int(counts[0]), yes=int(counts[1]))
        nodes.append(node)

    def fixture(vector, actual=None):
        matrix = np.array([vector])
        return {
            "features": dict(zip((field[0] for field in FIELDS), matrix[0].tolist())),
            "prediction": int(model.predict(matrix)[0]),
            "leafId": int(model.apply(matrix)[0]),
            **({"actual": int(actual)} if actual is not None else {}),
        }

    features = [
        {"key": key, "label": label, "min": minimum, "max": maximum, "step": step,
         **({"categories": CATEGORIES[key]} if key in CATEGORIES else {})}
        for key, label, minimum, maximum, step in FIELDS
    ]
    numeric_boundaries = []
    for node in nodes:
        if node["left"] == -1:
            continue
        field = features[node["feature"]]
        if field.get("categories"):
            continue
        vector = X[test_ids[0]].tolist()
        for value in (node["threshold"], np.nextafter(np.float32(node["threshold"]), np.float32(np.inf)).item()):
            if field["min"] <= value <= field["max"]:
                vector[node["feature"]] = value
                numeric_boundaries.append(fixture(vector.copy()))
    return {
        "features": features, "nodes": nodes, "selection": chosen,
        "depthScores": depth_scores,
        "counts": {"train": len(train_ids), "validation": len(validation_ids), "test": len(test_ids)},
        "baseline": accuracy_score(y[test_ids], np.full(len(test_ids), majority)),
        "confusion": dict(tn=int(tn), fp=int(fp), fn=int(fn), tp=int(tp)),
        "sampleRows": data[:8].tolist(),
    }, {"heldOut": [fixture(X[i], y[i]) for i in test_ids], "thresholds": numeric_boundaries}


if __name__ == "__main__":
    here = Path(__file__).parent
    platform = here.parents[2] / "student-platform"
    csv_path = here / "attendance.csv"
    write_dataset(csv_path)
    model, fixtures = train(csv_path)
    lesson = platform / "src" / "lessons" / "week-01-machine-learning"
    targets = {
        lesson / "model.json": model,
        platform / "tests" / "week-01-parity.json": fixtures,
    }
    for path, content in targets.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(content, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("Selected:", model["selection"])
    print("Held-out counts:", model["confusion"], "| Baseline:", model["baseline"])
