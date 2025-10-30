#!/bin/bash

# Project Nexus - Vercel Deployment Script
# This script automates the deployment to Vercel
# Usage: ./deploy-vercel.sh [GEMINI_API_KEY] [VERCEL_TOKEN]

echo "🚀 Starting Project Nexus Deployment to Vercel..."
echo ""

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found. Installing..."
    npm install -g vercel
fi

# Get API key from argument or environment variable
if [ -n "$1" ]; then
    GEMINI_API_KEY="$1"
elif [ -n "$VITE_GEMINI_API_KEY" ]; then
    GEMINI_API_KEY="$VITE_GEMINI_API_KEY"
else
    echo "❌ Error: GEMINI_API_KEY not provided"
    echo "Usage: ./deploy-vercel.sh [GEMINI_API_KEY] [VERCEL_TOKEN]"
    echo "Or set VITE_GEMINI_API_KEY environment variable"
    exit 1
fi

# Get Vercel token from argument or environment variable
if [ -n "$2" ]; then
    export VERCEL_TOKEN="$2"
fi

echo "✅ Environment variables configured"
echo ""

# Deploy to Vercel
echo "📦 Deploying to Vercel..."
vercel --prod --yes \
  --env VITE_GEMINI_API_KEY="$GEMINI_API_KEY" \
  --build-env VITE_GEMINI_API_KEY="$GEMINI_API_KEY"

echo ""
echo "✅ Deployment complete!"
