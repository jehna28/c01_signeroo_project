"""
Script that uploads .webm files in scripts/outputs to Supabase Storage (bucket
name = sasl-signs).

To run this script:
1. Enable virtual environment (recommended)
	cd backend/scripts
	python3.9 -m venv .venv
	python3.9 source .venv/bin/activate
2. Install required dependencies
	python3.9 -m pip install -r requirements.txt
3. Run script
	python3.9 upload_glosses.py

Note: This script was tested with Python 3.9
"""

from __future__ import annotations

import mimetypes
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

STORAGE_BUCKET_NAME = "sasl-signs"
INPUTS_DIR = "outputs"


def require_env(name: str) -> str:
	value = os.getenv(name)
	if not value:
		print(f"Missing required environment variable: {name}", file=sys.stderr)
		sys.exit(1)
	return value


def iter_webm_files(root: Path) -> list[Path]:
	return sorted(
		p
		for p in root.rglob("*")
		if p.is_file() and p.suffix.lower() == ".webm"
	)


def upload_file(
	*,
	supabase_url: str,
	supabase_key: str,
	bucket: str,
	object_path: str,
	local_file: Path,
	upsert: bool,
) -> tuple[bool, str]:
	object_path_encoded = urllib.parse.quote(object_path, safe="/")
	url = f"{supabase_url.rstrip('/')}/storage/v1/object/{bucket}/{object_path_encoded}"

	content_type = mimetypes.guess_type(local_file.name)[0] or "application/octet-stream"
	body = local_file.read_bytes()

	headers = {
		"apikey": supabase_key,
		"Authorization": f"Bearer {supabase_key}",
		"Content-Type": content_type,
		"x-upsert": "true" if upsert else "false",
	}

	request = urllib.request.Request(url, data=body, headers=headers, method="POST")

	try:
		with urllib.request.urlopen(request) as response:
			code = response.getcode()
			if 200 <= code < 300:
				return True, f"HTTP {code}"
			return False, f"Unexpected response code: {code}"
	except urllib.error.HTTPError as err:
		details = err.read().decode("utf-8", errors="replace")
		return False, f"HTTP {err.code}: {details}"
	except urllib.error.URLError as err:
		return False, f"Network error: {err.reason}"


def main() -> None:
	source_root = Path(INPUTS_DIR).expanduser().resolve()

	if not source_root.exists() or not source_root.is_dir():
		print(f"Source folder not found: {source_root}", file=sys.stderr)
		sys.exit(1)

	supabase_url = require_env("SUPABASE_URL")
	supabase_key = require_env("SUPABASE_SECRET_KEY")

	files = iter_webm_files(source_root)
	if not files:
		print(f"No .webm files found in {source_root}")
		return

	success_count = 0

	print(f"Found {len(files)} .webm file(s) in {source_root}")
	print(f"Uploading to bucket '{STORAGE_BUCKET_NAME}'")

	for file_path in files:
		object_path = file_path.relative_to(source_root).as_posix()
		ok, message = upload_file(
			supabase_url=supabase_url,
			supabase_key=supabase_key,
			bucket=STORAGE_BUCKET_NAME,
			object_path=object_path,
			local_file=file_path,
			upsert=True,
		)
		status = "OK" if ok else "FAIL"
		print(f"[{status}] {file_path} -> {object_path} ({message})")
		if ok:
			success_count += 1

	print(f"\nUpload complete: {success_count}/{len(files)} succeeded")
	if success_count != len(files):
		sys.exit(2)


if __name__ == "__main__":
	main()
