# Resume Setup Guide

## How to Add Your Resume to the Portfolio

To integrate your resume into the portfolio, follow these simple steps:

### Step 1: Upload to Google Drive
1. Upload your resume PDF file to Google Drive
2. Right-click on the uploaded file
3. Select "Share" → "Get link"
4. Change permissions to "Anyone with the link can view"
5. Copy the sharing link

### Step 2: Extract File ID
From your Google Drive sharing link:
```
https://drive.google.com/file/d/1ABCDEfghIJKLmnopQRSTuvwxYZ123456/view?usp=sharing
```
The file ID is: `1ABCDEfghIJKLmnopQRSTuvwxYZ123456`

### Step 3: Update Portfolio Code
1. Open `components/Resume.js`
2. Find the line: `const GOOGLE_DRIVE_FILE_ID = 'YOUR_GOOGLE_DRIVE_FILE_ID_HERE';`
3. Replace `YOUR_GOOGLE_DRIVE_FILE_ID_HERE` with your actual file ID
4. Save the file

### Step 4: Test Functionality
- View resume: Embedded preview should load automatically
- Download: Users can download PDF directly
- Fullscreen: Opens Google Drive viewer in new tab

## Features Included
- **Online Viewer**: Embedded PDF preview in portfolio
- **Download Button**: Direct PDF download via Google Drive
- **Fullscreen View**: Opens in Google Drive for better viewing
- **Mobile Responsive**: Works perfectly on all devices
- **Professional Layout**: Matches portfolio design theme

## File Structure
```
components/
├── Resume.js (Main resume component)
trickle/
├── notes/
    └── resume-setup-guide.md (This setup guide)
```

## Troubleshooting
- If resume doesn't load: Check file permissions in Google Drive
- If download doesn't work: Verify the file ID is correct
- For privacy: Only "Anyone with link" permission is needed, file won't be publicly searchable