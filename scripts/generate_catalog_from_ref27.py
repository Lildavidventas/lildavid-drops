#!/usr/bin/env python3
"""
scripts/generate_catalog_from_ref27.py

Genera las 8 vistas de catálogo estandarizadas (1200x1200 WebP, fondo #FFFFFF puro)
para cada SKU en dist/assets/productos/<SKU>/, manteniendo identidad y colores
uniformes del producto de referencia y replicando exactamente las 8 posiciones/ángulos
de fotos/27/.

Uso:
  # Probar con 1 SKU:
  python scripts/generate_catalog_from_ref27.py --sku 323419-164

  # Generar todos los 45 SKUs (con reanudación automática):
  python scripts/generate_catalog_from_ref27.py --all --skip-existing
"""

import os
import sys
import io
import time
import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
from dotenv import load_dotenv
from PIL import Image
from google import genai
from google.genai import types

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PRODUCTS_DIR = os.path.join(ROOT_DIR, "dist", "assets", "productos")
POSE_REF_DIR = os.path.join(ROOT_DIR, "fotos", "27")
DEFAULT_OUT_DIR = os.path.join(ROOT_DIR, "output_catalog_1200")

POSE_SPECS = [
    (
        "01_lateral",
        "198959997042_1_20260624-mrtPeru.webp",
        "1. Lateral 90-degree external side profile of ONE single sneaker, horizontal, toe pointing LEFT, heel on right.",
    ),
    (
        "02_outsole",
        "198959997042_2_20260624-mrtPeru.webp",
        "2. Bottom outsole flat lay view of ONE single sneaker, horizontal, toe pointing LEFT, heel on right, showing full rubber tread.",
    ),
    (
        "03_medial",
        "198959997042_3_20260624-mrtPeru.webp",
        "3. Medial 90-degree inner side profile of ONE single sneaker, horizontal, toe pointing RIGHT, heel on left.",
    ),
    (
        "04_top_down",
        "198959997042_4_20260624-mrtPeru.webp",
        "4. Top-down overhead flat lay of the PAIR side by side vertically, both toes pointing DOWN, heels at top.",
    ),
    (
        "05_3-4_front",
        "198959997042_5_20260624-mrtPeru.webp",
        "5. Three-quarter (3/4) front perspective of the PAIR together, angled diagonally facing LEFT.",
    ),
    (
        "06_rear",
        "198959997042_6_20260624-mrtPeru.webp",
        "6. Direct 180-degree rear heel view of the PAIR side by side, centered, showing both heel tabs and back midsoles.",
    ),
    (
        "07_macro_laces",
        "198959997042_7_20260624-mrtPeru.webp",
        "7. Close-up diagonal macro detail shot of the upper eyelets, laces, tongue label, and front/lateral Swoosh or side panel.",
    ),
    (
        "08_macro_heel",
        "198959997042_8_20260624-mrtPeru.webp",
        "8. Close-up diagonal macro detail shot of the rear heel counter, side logo/emblem, stitching, and midsole texture.",
    ),
]


def load_sku_references(sku_dir: str, max_refs: int = 4) -> list[Image.Image]:
    """Load key reference images for the SKU to lock exact colors and identity."""
    preferred = [
        "01-lateral.webp",
        "03-3-4-front.webp",
        "06-rear.webp",
        "08-outsole.webp",
        "02-medial.webp",
        "07-top-down.webp",
    ]
    files = sorted(f for f in os.listdir(sku_dir) if f.lower().endswith((".webp", ".png", ".jpg", ".jpeg")))
    chosen = [f for f in preferred if f in files]
    for f in files:
        if f not in chosen:
            chosen.append(f)
    chosen = chosen[:max_refs]
    imgs = []
    for f in chosen:
        with Image.open(os.path.join(sku_dir, f)) as im:
            imgs.append(im.convert("RGB"))
    return imgs


def normalize_to_1200_white_webp(raw_bytes: bytes, dst_path: str, size: int = 1200) -> None:
    """Convert generated image bytes to exact 1200x1200 WebP on pure #FFFFFF."""
    with Image.open(io.BytesIO(raw_bytes)) as im:
        im = im.convert("RGB")
        w, h = im.size
        if (w, h) != (size, size):
            scale = min(size / w, size / h)
            nw, nh = max(1, int(round(w * scale))), max(1, int(round(h * scale)))
            resized = im.resize((nw, nh), Image.Resampling.LANCZOS)
            canvas = Image.new("RGB", (size, size), (255, 255, 255))
            canvas.paste(resized, ((size - nw) // 2, (size - nh) // 2))
            im = canvas
        os.makedirs(os.path.dirname(dst_path), exist_ok=True)
        tmp = dst_path + ".tmp.webp"
        im.save(tmp, "WEBP", quality=90, method=6)
        if os.path.exists(dst_path):
            os.remove(dst_path)
        os.rename(tmp, dst_path)


def build_prompt(sku: str, angle_desc: str) -> str:
    return (
        f"Commercial e-commerce studio footwear photograph for SKU {sku}.\n"
        "The FIRST image is ONLY the POSE / CAMERA ANGLE / FRAMING template.\n"
        "The SUBSEQUENT images are the EXACT PRODUCT IDENTITY & COLORWAY reference.\n\n"
        "STRICT RULES:\n"
        "- Keep the EXACT same sneaker model, silhouette, materials, stitching, logos, and 100% uniform colorway from the product reference images (zero color drift).\n"
        "- Replicate ONLY the camera angle, framing, and shoe orientation of the FIRST (pose template) image.\n"
        "- Pure solid white background (#FFFFFF) with no gray gradients or studio props.\n"
        "- Neutral 5500K studio lighting, edge-to-edge f/8 sharpness, subtle soft grounded contact shadow.\n"
        f"- Required angle: {angle_desc}\n"
        "- Output square 1:1 composition, centered with balanced white margins."
    )


def generate_single_angle(
    client: genai.Client,
    sku: str,
    sku_refs: list[Image.Image],
    pose_img: Image.Image,
    angle_key: str,
    angle_desc: str,
    dst_path: str,
    models_priority: list[str],
) -> tuple[bool, str]:
    prompt = build_prompt(sku, angle_desc)
    contents = [pose_img, *sku_refs, prompt]

    last_err = ""
    for model_name in models_priority:
        for attempt in range(3):
            try:
                resp = client.models.generate_content(
                    model=model_name,
                    contents=contents,
                    config=types.GenerateContentConfig(
                        response_modalities=["IMAGE"],
                        image_config=types.ImageConfig(aspect_ratio="1:1"),
                    ),
                )
                for part in (resp.parts or []):
                    if part.inline_data and part.inline_data.data:
                        normalize_to_1200_white_webp(part.inline_data.data, dst_path, 1200)
                        return True, f"{model_name}"
                last_err = f"{model_name}: empty image response"
            except Exception as e:
                last_err = f"{model_name}: {e}"
                if any(code in str(e) for code in ("503", "429", "UNAVAILABLE", "RESOURCE_EXHAUSTED")):
                    time.sleep(2 ** (attempt + 1))
                    continue
                break
    return False, last_err


def process_sku(
    client: genai.Client,
    sku: str,
    out_dir: str,
    pose_imgs: dict[str, Image.Image],
    models_priority: list[str],
    skip_existing: bool,
) -> tuple[str, int, int, list[str]]:
    sku_dir = os.path.join(PRODUCTS_DIR, sku)
    if not os.path.isdir(sku_dir):
        return sku, 0, 8, [f"Missing directory: {sku_dir}"]

    sku_refs = load_sku_references(sku_dir)
    if not sku_refs:
        return sku, 0, 8, [f"No reference images in {sku_dir}"]

    ok_count = 0
    errors = []
    for angle_key, _, angle_desc in POSE_SPECS:
        dst_path = os.path.join(out_dir, sku, f"{sku}_{angle_key}.webp")
        if skip_existing and os.path.exists(dst_path) and os.path.getsize(dst_path) > 1000:
            ok_count += 1
            continue
        ok, info = generate_single_angle(
            client, sku, sku_refs, pose_imgs[angle_key], angle_key, angle_desc, dst_path, models_priority
        )
        if ok:
            ok_count += 1
            print(f"  [OK] {sku} -> {angle_key} ({info})", flush=True)
        else:
            errors.append(f"{angle_key}: {info}")
            print(f"  [ERR] {sku} -> {angle_key}: {info}", flush=True)
    return sku, ok_count, len(errors), errors


def main():
    parser = argparse.ArgumentParser(description="Generate 1200x1200 WebP catalog images using productos + fotos/27 poses.")
    parser.add_argument("--sku", type=str, help="Single SKU to process (e.g. 323419-164)")
    parser.add_argument("--all", action="store_true", help="Process all SKUs in dist/assets/productos")
    parser.add_argument("--limit", type=int, default=0, help="Limit number of SKUs when using --all")
    parser.add_argument("--workers", type=int, default=2, help="Parallel SKU workers (default: 2)")
    parser.add_argument("--skip-existing", action="store_true", help="Skip already generated 1200x1200 WebP files")
    parser.add_argument("--output-dir", type=str, default=DEFAULT_OUT_DIR, help="Output directory")
    parser.add_argument("--model", type=str, default="gemini-3.1-flash-image", help="Primary Gemini image model")
    args = parser.parse_args()

    load_dotenv(os.path.join(ROOT_DIR, ".env"))
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        print("ERROR: GEMINI_API_KEY not found in .env", file=sys.stderr)
        sys.exit(1)

    if not args.sku and not args.all:
        parser.print_help()
        sys.exit(1)

    client = genai.Client(api_key=api_key)
    models_priority = [args.model]
    for fallback in ("gemini-2.5-flash-image", "gemini-3.1-flash-lite-image"):
        if fallback not in models_priority:
            models_priority.append(fallback)

    pose_imgs = {}
    for angle_key, pose_file, _ in POSE_SPECS:
        with Image.open(os.path.join(POSE_REF_DIR, pose_file)) as im:
            pose_imgs[angle_key] = im.convert("RGB")

    if args.sku:
        skus = [args.sku]
    else:
        skus = sorted(d for d in os.listdir(PRODUCTS_DIR) if os.path.isdir(os.path.join(PRODUCTS_DIR, d)))
        if args.limit > 0:
            skus = skus[: args.limit]

    print(f"Starting generation for {len(skus)} SKU(s) -> {args.output_dir} (models: {models_priority})", flush=True)
    t0 = time.time()

    total_ok = 0
    total_err = 0
    with ThreadPoolExecutor(max_workers=max(1, args.workers)) as ex:
        futs = {
            ex.submit(process_sku, client, sku, args.output_dir, pose_imgs, models_priority, args.skip_existing): sku
            for sku in skus
        }
        for fut in as_completed(futs):
            sku, ok_c, err_c, errs = fut.result()
            total_ok += ok_c
            total_err += err_c
            if errs:
                print(f"[SUMMARY] {sku}: {ok_c}/8 OK, {err_c} errors -> {errs}", flush=True)
            else:
                print(f"[SUMMARY] {sku}: 8/8 OK", flush=True)

    print(f"\nDone in {time.time() - t0:.1f}s | Total OK: {total_ok} | Total Errors: {total_err}", flush=True)


if __name__ == "__main__":
    main()
