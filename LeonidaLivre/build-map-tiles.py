"""Generate Leaflet detail tiles from Rockstar's printable Leonida poster."""

import argparse
import json
from hashlib import sha256
from io import BytesIO
from math import ceil, floor
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageCms


DOCS = Path(__file__).resolve().parent.parent / "docs"
POSTER = "Leonida_Map_Poster_Printable.jpg"
POSTER_SHA256 = "7ef9038e6e5ba00d7186dd96bf94d725e139d01d2f3469635ec2c2d8954ceaa2"
# Normalized print coordinates of the edges of the web poster used to register the pins.
PRINT_REGISTRATION = (0.00109665, 0.00065429, 0.99897043, 0.99886735)


def read_poster(archive):
    with ZipFile(archive) as source:
        contents = source.read(POSTER)
    if sha256(contents).hexdigest() != POSTER_SHA256:
        raise ValueError("The printable poster has changed. Check the map registration before generating tiles.")
    with Image.open(BytesIO(contents)) as image:
        profile = ImageCms.ImageCmsProfile(BytesIO(image.info["icc_profile"]))
        return ImageCms.profileToProfile(image, profile, ImageCms.createProfile("sRGB"), outputMode="RGB")


def write_tiles(image, config):
    (south, west), (north, east) = config["posterBounds"]
    clip_top, clip_right, clip_bottom, clip_left = config["posterClip"]
    detail = config["detailTiles"]
    size = detail["size"]
    source_left, source_top, source_right, source_bottom = PRINT_REGISTRATION
    output = DOCS / "images" / "mapa" / "detalhe"
    count = 0

    for zoom in range(detail["minZoom"], detail["maxZoom"] + 1):
        # L.CRS.Simple maps (latitude, longitude) to (longitude, -latitude) * 2**zoom.
        scale = 2**zoom
        left, top = west * scale, -north * scale
        width, height = (east - west) * scale, (north - south) * scale
        visible_left = left + width * clip_left
        visible_top = top + height * clip_top
        visible_right = left + width * (1 - clip_right)
        visible_bottom = top + height * (1 - clip_bottom)
        sx = image.width * (source_right - source_left) / width
        sy = image.height * (source_bottom - source_top) / height

        for x in range(floor(visible_left / size), ceil(visible_right / size)):
            for y in range(floor(visible_top / size), ceil(visible_bottom / size)):
                tile_left, tile_top = x * size, y * size
                start_x = source_left * image.width + (tile_left - left) * sx
                start_y = source_top * image.height + (tile_top - top) * sy
                tile = image.transform(
                    (size, size), Image.Transform.AFFINE,
                    (sx, 0, start_x, 0, sy, start_y), Image.Resampling.BICUBIC,
                )
                crop = (
                    max(0, round(visible_left - tile_left)),
                    max(0, round(visible_top - tile_top)),
                    min(size, round(visible_right - tile_left)),
                    min(size, round(visible_bottom - tile_top)),
                )
                if crop != (0, 0, size, size):
                    alpha = Image.new("L", tile.size)
                    alpha.paste(255, crop)
                    tile.putalpha(alpha)

                path = output / str(zoom) / str(x) / f"{y}.webp"
                path.parent.mkdir(parents=True, exist_ok=True)
                tile.save(path, "WEBP", quality=90, method=4)
                count += 1

    return count


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path, help="Rockstar's Leonida_Map_Poster_Printable.zip")
    args = parser.parse_args()
    text = (DOCS / "mapa-config.js").read_text(encoding="utf-8")
    config = json.loads(text.partition("=")[2].strip().removesuffix(";"))
    with read_poster(args.archive) as image:
        print(f"{write_tiles(image, config)} detail tiles built from {image.width} × {image.height} px.")


if __name__ == "__main__":
    main()
