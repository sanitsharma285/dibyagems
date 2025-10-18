#!/bin/bash
if [ -z "$1" ]; then echo "Usage: ./deploy.sh <git-repo-url>"; exit 1; fi
git init
git add .
git commit -m "Initial DibyaGems site with images"
git branch -M main
git remote add origin $1
git push -u origin main
