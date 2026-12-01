import os
import shutil
import zipfile
from pathlib import Path

DOWNLOADS_DIR = Path(r"C:\Users\deniz\Downloads")
PROJECT_ROOT = Path(__file__).resolve().parent.parent
PREUVES_DIR = PROJECT_ROOT / "public" / "images" / "preuves"
DOCS_DIR = PROJECT_ROOT / "public" / "docs"
IMAGES_DIR = PROJECT_ROOT / "public" / "images"
PERSO_DIR = IMAGES_DIR / "perso"

# Strict allow-list of 25 media files from ppt/media/
# Never extract internal org charts (slides 11-12) or any non-listed media.
MEDIA_ALLOW_LIST: dict[str, str] = {
    "image46.png": "smartlight-sysml-bdd.png",
    "image47.png": "smartlight-pcb-kicad-3d.png",
    "image48.png": "smartlight-gerber-files.png",
    "image50.png": "maquette-domotique-automate.png",
    "image51.png": "robot-ir-code-arduino.png",
    "image52.png": "filtre-rauch-bode.png",
    "image55.png": "ventilateur-industriel-schema-fusible.png",
    "image64.png": "sae401-labview-vi-http.png",
    "image66.png": "sae401-shelly-em-ui.png",
    "image39.jpeg": "naval-fdi-fregate.jpg",
    "image53.png": "fdi-banc-equerre-3d-abs.png",
    "image54.jpeg": "fdi-banc-coffret-usine.jpg",
    "image57.png": "fdi-sonde-pt.png",
    "image58.png": "fdi-cartouche-chauffante.png",
    "image59.png": "fdi-coffret-connectique-essais.png",
    "image65.jpeg": "fdi-coffret-face-avant-cablee.jpg",
    "image34.jpeg": "naval-sna-rubis.jpg",
    "image56.jpeg": "sna-rubis-groupe-convertisseur-force.jpg",
    "image38.JPG": "naval-cmt-andromede.jpg",
    "image61.png": "cmt-condensateur-puissance.png",
    "image62.png": "cmt-lcrmetre-bk880.png",
    "image63.png": "cmt-carte-electronique-cran-moteur.png",
    "image35.jpeg": "naval-flf-aconit.jpg",
    "image36.jpeg": "flf-banc-hydraulique-1.jpg",
    "image37.jpeg": "flf-banc-hydraulique-2.jpg",
}


def find_pptx() -> Path:
    matches = [
        f
        for f in os.listdir(DOWNLOADS_DIR)
        if "SOUTENANCE" in f
        and "YALCINKAYA" in f
        and f.endswith(".pptx")
        and not f.startswith("._")
    ]
    if not matches:
        raise FileNotFoundError(
            f"No matching PPTX found in {DOWNLOADS_DIR}"
        )
    if len(matches) > 1:
        matches.sort()
    return DOWNLOADS_DIR / matches[0]


def main() -> None:
    PREUVES_DIR.mkdir(parents=True, exist_ok=True)
    DOCS_DIR.mkdir(parents=True, exist_ok=True)
    PERSO_DIR.mkdir(parents=True, exist_ok=True)

    pptx_path = find_pptx()
    print(f"Using PPTX: {pptx_path}")

    with zipfile.ZipFile(pptx_path, "r") as zf:
        available = set(zf.namelist())
        for src_name, dest_name in MEDIA_ALLOW_LIST.items():
            zip_member = f"ppt/media/{src_name}"
            if zip_member not in available:
                raise FileNotFoundError(f"Missing in archive: {zip_member}")
            dest_path = PREUVES_DIR / dest_name
            with zf.open(zip_member) as src_file, open(dest_path, "wb") as out_file:
                shutil.copyfileobj(src_file, out_file)
            size = dest_path.stat().st_size
            if size <= 0:
                raise ValueError(f"Empty extracted file: {dest_path}")
            print(f"  [OK] {src_name} -> {dest_name} ({size} bytes)")

    # Copy CV PDF
    cv_src = DOWNLOADS_DIR / "CV deniz.pdf"
    if not cv_src.exists():
        raise FileNotFoundError(f"Missing CV: {cv_src}")
    cv_dest = DOCS_DIR / "CV_YALCINKAYA_Deniz.pdf"
    shutil.copy2(cv_src, cv_dest)
    print(f"  [OK] CV deniz.pdf -> {cv_dest} ({cv_dest.stat().st_size} bytes)")

    # Copy GEII logo
    logo_src = DOWNLOADS_DIR / "logogeii.png"
    if not logo_src.exists():
        raise FileNotFoundError(f"Missing logo: {logo_src}")
    logo_dest = IMAGES_DIR / "logogeii.png"
    shutil.copy2(logo_src, logo_dest)
    print(f"  [OK] logogeii.png -> {logo_dest} ({logo_dest.stat().st_size} bytes)")

    # Create .gitkeep in public/images/perso/
    gitkeep_path = PERSO_DIR / ".gitkeep"
    gitkeep_path.write_text("", encoding="utf-8")
    print(f"  [OK] Created {gitkeep_path}")

    print(f"\nExtraction complete: {len(MEDIA_ALLOW_LIST)} proofs + CV + GEII logo.")


if __name__ == "__main__":
    main()
