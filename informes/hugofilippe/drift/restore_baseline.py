#!/usr/bin/env python3
"""Restaura una línea base de drift exportada a JSON en la base SQLite local.

Los contenedores en la nube son efímeros y `~/.cache/claude-seo/drift/baselines.db`
desaparece entre sesiones. Este script reinserta la fila exportada para que
`scripts/drift_compare.py` pueda compararla con el estado actual de la página.

Uso:
    python3 informes/hugofilippe/drift/restore_baseline.py <export.json>

Salida: JSON con el id asignado en la base de datos local.
"""
import argparse
import json
import os
import sqlite3
import sys

REPO_SCRIPTS = os.path.join(
    os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "scripts"
)
sys.path.insert(0, os.path.abspath(REPO_SCRIPTS))

from drift_baseline import init_db  # noqa: E402


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("export", help="Ruta del JSON exportado")
    args = parser.parse_args()

    with open(args.export, encoding="utf-8") as fh:
        row = json.load(fh)["row"]
    row.pop("id", None)

    conn: sqlite3.Connection = init_db()
    existing = conn.execute(
        "SELECT id FROM baselines WHERE url_hash = ? AND timestamp = ?",
        (row["url_hash"], row["timestamp"]),
    ).fetchone()
    if existing:
        print(json.dumps({"status": "already_present", "baseline_id": existing[0]}))
        return

    cols = ", ".join(row.keys())
    marks = ", ".join("?" for _ in row)
    cur = conn.execute(
        f"INSERT INTO baselines ({cols}) VALUES ({marks})", tuple(row.values())
    )
    conn.commit()
    print(json.dumps({"status": "restored", "baseline_id": cur.lastrowid,
                      "url": row["url"], "timestamp": row["timestamp"]}))


if __name__ == "__main__":
    main()
