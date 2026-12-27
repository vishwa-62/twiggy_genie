# Dataset

The official dataset was not present in the supplied workspace. The application uses a clearly labeled demonstration seed in `backend/app.py`.

For official data, create `datasets/official.*` and add an importer that preserves source IDs, cities, prices, ingredients, allergens, ratings and delivery fields. Unknown allergen fields must be retained and never treated as safe.
