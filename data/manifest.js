// Niveaux et lots de données. Un nouveau lot = une entrée ici (chargé à la demande, aucune balise <script>).
// reviewed:true UNIQUEMENT après relecture humaine du lot.
HSK.setManifest({
  "schema": 2,
  "levels": [
    {
      "level": 1,
      "code": "HSK1",
      "chunks": [
        {
          "id": "l1-p01",
          "file": "words/l1/p01.js",
          "count": 150,
          "reviewed": true,
          "source": "legacy-hsk2.0-l1"
        },
        { "id": "l1-p02", "file": "words/l1/p02.js", "count": 52, "reviewed": false, "source": "hsk3.0-l1" },
        { "id": "l1-p03", "file": "words/l1/p03.js", "count": 52, "reviewed": false, "source": "hsk3.0-l1" },
        { "id": "l1-p04", "file": "words/l1/p04.js", "count": 50, "reviewed": false, "source": "hsk3.0-l1" }
      ],
      "groups": "groups/l1.js",
      "stories": "stories/l1.js"
    }
  ]
});
