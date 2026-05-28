#!/bin/bash

jq -c '.[]' events.json | while read event; do
  curl -X POST http://art-bridge.kr/wp-json/wp/v2/events \
    -H "Content-Type: application/json" \
    -H "Authorization: Basic $(echo -n 'kazuo:sQDo I9wy scOg xZr1 L1Is YZsi' | base64)" \
    -d "$event"
done
