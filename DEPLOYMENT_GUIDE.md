# 🚀 Deployment Guide for Dire Dawa Coffee House

## Quick Commands (Copy & Paste)

Replace `YOUR_USERNAME` with your actual GitHub username in the commands below:

```bash
# 1. Initialize git repository
git init

# 2. Add all files to staging
git add .

# 3. Create initial commit
git commit -m "Initial commit: Dire Dawa Coffee House website"

# 4. Add GitHub repository as remote origin
git remote add origin https://github.com/YOUR_USERNAME/dire-dawa-coffee-house.git

# 5. Create and switch to main branch
git branch -M main

# 6. Push to GitHub
git push -u origin main
```

## Step-by-Step Process

### 1. Create GitHub Repository
- Go to github.com → New repository
- Name: `dire-dawa-coffee-house`
- Public repository
- Don't initialize with README

### 2. Run Commands in Terminal
Open terminal in your project folder and run the commands above.

### 3. Enable GitHub Pages
- Go to repository Settings
- Scroll to "Pages" section
- Source: "Deploy from a branch"
- Branch: "main"
- Folder: "/ (root)"
- Click "Save"

### 4. Access Your Website
Your site will be live at:
```
https://YOUR_USERNAME.github.io/dire-dawa-coffee-house
```

## Troubleshooting

### If you get authentication errors:
1. Use GitHub Desktop app, or
2. Set up SSH keys, or  
3. Use personal access token instead of password

### If pages don't deploy:
- Check that index.html is in root directory
- Wait 5-10 minutes for deployment
- Check repository Settings → Pages for status

## After Deployment

✅ Test all sections work correctly
✅ Check mobile responsiveness  
✅ Verify all images load properly
✅ Test navigation and animations
✅ Share your live website URL!

---
Need help? Check GitHub's documentation or ask for assistance!