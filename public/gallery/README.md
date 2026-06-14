# Sharada Hospital Photo Gallery Folder

Welcome to the **Sharada Hospital Gallery** direct upload system! 

You can place your photos directly inside this folder to display them elegantly in the website's gallery page.

## How to add photos directly:

1. **Upload your image files** to this folder (e.g. `/public/gallery/`). Please use standard formats like `.jpg`, `.png`, or `.jpeg`.
2. **Update the gallery index config** inside `/public/gallery/gallery-config.json` to tell the website how to display them!

### Supported properties in `/public/gallery/gallery-config.json`:
- `"filename"`: The actual name of your file (e.g., `my_photo.jpg`).
- `"titleEn"`: English title of the photograph.
- `"titleTe"`: Telugu title of the photograph.
- `"category"`: Category tag. Supported values:
  - `"ot"` (Operation Theatres)
  - `"suites"` (Recovery Wards)
  - `"procedures"` (Surgical & Clinical Procedures)
  - `"tech"` (Advanced Equipment)
  - `"consultation"` (Outpatient Rooms)
- `"descriptionEn"`: English description.
- `"descriptionTe"`: Telugu description.

### Quick Example entry:
```json
{
  "id": "my-photo-unique-id",
  "filename": "my_new_photo.jpg",
  "titleEn": "New Surgical Console",
  "titleTe": "కొత్త శస్త్రచికిత్స కన్సోల్",
  "category": "tech",
  "descriptionEn": "Equipped with high fidelity visualization systems.",
  "descriptionTe": "అధిక నాణ్యత గల విజువలైజేషన్ సిస్టమ్స్."
}
```

The website will automatically load the configured images from this folder, watch for any file reading issues, and gracefully default to vector models or native placeholders if files are still being uploaded or are of mismatched formats.
