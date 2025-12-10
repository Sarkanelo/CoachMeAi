# GitHub Setup & Update Guide

## ✅ Setup Complete!

Your repository is live at: **https://github.com/Sarkanelo/CoachMeAi**

Everything is already configured and your code has been pushed to GitHub!

---

## 📤 How to Push Major Updates (Every Time)

When you've made significant changes and want to push them to GitHub:

### Option 1: Using Cursor's Source Control Panel (Easiest)
1. Click the **Source Control** icon in the left sidebar (looks like a branch icon)
2. Review your changes in the "Changes" section
3. Type a commit message describing your changes (e.g., "Add workout tracking feature")
4. Click the **✓** (checkmark) button to commit
5. Click the **...** (three dots) menu → **Push** → **Push**

### Option 2: Using Terminal Commands
Open terminal in Cursor and run:

```bash
cd /Users/nebojsa/Desktop/CoachMeAi

# See what changed
git status

# Add all changes
git add .

# Commit with a descriptive message
git commit -m "Describe your changes here"

# Push to GitHub
git push
```

### Good Commit Messages
Write clear, descriptive commit messages:
- ✅ "Add exercise bank screen with search functionality"
- ✅ "Implement workout timer and set logging"
- ✅ "Fix navigation bug in program creation flow"
- ❌ "update" or "changes" (too vague)

---

## 🔍 Quick Commands Reference

- **Check status:** `git status`
- **See what changed:** `git diff`
- **View commit history:** `git log --oneline`
- **Pull latest changes:** `git pull` (if working on multiple machines)

---

## ⚠️ Troubleshooting

**"Remote origin already exists"**
- Run: `git remote remove origin` then add it again

**"Authentication failed"**
- Make sure you're logged into GitHub in your browser
- You may need to use a Personal Access Token instead of password
- Or set up SSH keys for easier authentication

**"Branch is behind"**
- Run: `git pull` first, then `git push`
