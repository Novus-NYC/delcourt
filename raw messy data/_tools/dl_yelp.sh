#!/bin/bash
# usage: dl_yelp.sh <tsv> <outdir>
mkdir -p "$2"; n=0
tail -n +2 "$1" | while IFS=$'\t' read -r id cap; do
  n=$((n+1)); slug=$(echo "$cap" | tr -cs 'A-Za-z0-9' '-' | sed 's/^-//;s/-$//' | cut -c1-60)
  f="$2/$(printf '%03d' $n)_${slug}_${id}.jpg"
  [ -s "$f" ] || curl -sS -f -L --max-time 40 -o "$f" "https://s3-media0.fl.yelpcdn.com/bphoto/${id}/o.jpg" || echo "FAIL $id"
  sleep 0.3
done
echo DONE
