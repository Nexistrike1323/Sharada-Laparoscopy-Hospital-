# Doctor Photos Repository

You can upload your doctor photos directly into this folder!

## How to Upload:
1. Use the **AI Studio File Explorer** sidebar.
2. Drag and drop your image files (JPG, PNG, WebP) directly into this **`public/doctors`** folder, or click the upload icon next to this folder.

## How to use the uploaded photos in your code:
Once you upload an image (for example, `dr_ajay.png` or `dr_sreenivasulu.jpg`), you can reference it directly as a path relative to the root:
* **`/doctors/dr_ajay.png`**
* **`/doctors/dr_sreenivasulu.jpg`**

You can update the image fields in your data files or tell me to update them for you!

For example, in `src/data/hospitalData.ts`:
```typescript
{
  id: 'dr_d_ajay_sravanth',
  name: 'Dr. D Ajay Sravanth',
  // ...
  image: '/doctors/your_uploaded_filename.png', // <-- Simply put the filename here
}
```
