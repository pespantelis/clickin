#!/bin/sh

set -e

echo "Creating photographers index..."
curl \
  -X POST 'http://localhost:7700/indexes' \
  -H 'Content-Type: application/json' \
  --data-binary '{
    "uid": "photographers",
    "primaryKey": "id"
  }'

echo ""
echo ""
echo "Creating shots index..."
curl \
  -X POST 'http://localhost:7700/indexes' \
  -H 'Content-Type: application/json' \
  --data-binary '{
    "uid": "shots",
    "primaryKey": "id"
  }'

echo ""
echo ""
echo "Updating photographers settings..."
curl \
  -X PATCH 'http://localhost:7700/indexes/photographers/settings' \
  -H 'Content-Type: application/json' \
  --data-binary '{
    "distinctAttribute": "id",
    "displayedAttributes": [
      "id",
      "name",
      "username",
      "image",
      "level",
      "location",
      "tfp",
      "totalShots",
      "sampleShots",
      "topics",
      "styles"
    ],
    "filterableAttributes": [
      "level",
      "tfp",
      "totalShots",
      "topics",
      "styles"
    ],
    "sortableAttributes": [
      "level",
      "totalShots"
    ],
    "faceting": {
      "maxValuesPerFacet": 1000
    }
  }'

echo ""
echo ""
echo "Updating shots settings..."
curl \
  -X PATCH 'http://localhost:7700/indexes/shots/settings' \
  -H 'Content-Type: application/json' \
  --data-binary '{
    "distinctAttribute": "id",
    "displayedAttributes": [
      "id",
      "userId",
      "username",
      "image",
      "url",
      "createdAt",
      "tags"
    ],
    "filterableAttributes": [
      "userId",
      "tags"
    ],
    "sortableAttributes": [
      "id",
      "createdAt"
    ],
    "faceting": {
      "maxValuesPerFacet": 1000
    }
  }'
