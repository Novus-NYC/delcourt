#!/usr/bin/env python3
"""Fetch public Instagram embed pages for a list of shortcodes; save caption, date, full-res first image.
Usage: igscrape.py <outdir> <account> <kind:shortcode> ...
"""
import sys, re, html, json, os, subprocess, datetime, urllib.request

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15"
ALPH = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"
IG_EPOCH_MS = 1314220021721


def sc_date(sc):
    n = 0
    for ch in sc[:11]:
        n = n * 64 + ALPH.index(ch)
    ms = (n >> 23) + IG_EPOCH_MS
    return datetime.datetime.utcfromtimestamp(ms / 1000).strftime("%Y-%m-%d")


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=40) as r:
        return r.read()


def best_src(tag):
    ss = re.search(r'srcset="([^"]+)"', tag)
    if ss:
        cands = []
        for part in html.unescape(ss.group(1)).split(","):
            bits = part.strip().split(" ")
            w = int(bits[1].rstrip("w")) if len(bits) > 1 and bits[1].endswith("w") else 0
            cands.append((w, bits[0]))
        cands.sort(reverse=True)
        return cands[0]
    s = re.search(r'src="([^"]+)"', tag)
    return (0, html.unescape(s.group(1))) if s else (0, None)


def main():
    outdir, account = sys.argv[1], sys.argv[2]
    os.makedirs(outdir, exist_ok=True)
    results = []
    for item in sys.argv[3:]:
        kind, sc = item.split(":", 1)
        date = sc_date(sc)
        rec = {"shortcode": sc, "kind": kind, "date_from_id": date,
               "url": f"https://www.instagram.com/{account}/{kind}/{sc}/", "files": []}
        try:
            page = get(f"https://www.instagram.com/p/{sc}/embed/captioned/").decode("utf-8", "replace")
            rec["is_sidecar_flag"] = '"isSidecar":true' in page
            rec["is_video"] = 'class="EmbeddedMediaVideo' in page or '"is_video":true' in page or kind == "reel"
            m = re.search(r'class="Caption"(.*?)(?:class="CaptionComments"|Add a comment|</div>\s*</div>\s*<div class="Footer)', page, re.S)
            if m:
                cap = re.sub(r"<br\s*/?>", "\n", m.group(1))
                cap = html.unescape(re.sub(r"<[^>]+>", "", cap))
                cap = re.sub(r"^\s*>?\s*" + re.escape(account) + r"\s*", "", cap.strip())
                rec["caption"] = re.sub(r"[ \t]+", " ", cap).strip()
            tag = re.search(r'<img class="EmbeddedMediaImage"[^>]*>', page)
            if tag:
                w, u = best_src(tag.group(0))
                if u:
                    fn = f"{date}_{sc}_1.jpg"
                    with open(os.path.join(outdir, fn), "wb") as f:
                        f.write(get(u))
                    rec["files"].append({"file": fn, "width": w, "src": u})
        except Exception as e:
            rec["error"] = str(e)
        if rec.get("is_video"):
            try:
                p = subprocess.run(["/opt/homebrew/bin/yt-dlp", "--no-progress", "-i", "--write-info-json",
                                    "-o", os.path.join(outdir, f"{date}_{sc}_%(autonumber)s.%(ext)s"),
                                    f"https://www.instagram.com/p/{sc}/"], capture_output=True, text=True, timeout=240)
                rec["yt_dlp_tail"] = (p.stdout + p.stderr)[-400:]
            except Exception as e:
                rec["yt_dlp_error"] = str(e)
        results.append(rec)
        print(sc, date, len(rec["files"]), "video" if rec.get("is_video") else "", "sidecar" if rec.get("is_sidecar_flag") else "", rec.get("error", ""), flush=True)
    with open(os.path.join(outdir, "_posts.json"), "w") as f:
        json.dump(results, f, ensure_ascii=False, indent=2)


if __name__ == "__main__":
    main()
