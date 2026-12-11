# Milo Frontend (Next.js)

Next.js 15 (App Router, JavaScript) + Tailwind CSS, built from the Milo Figma design: Electric Lime `#B7F500`, Obsidian Ink `#101010`, Space Grotesk, Inter and JetBrains Mono, desktop and mobile.

## Run
```bash
cp .env.example .env.local    # same API_KEY and JWT_SECRET as the backend
npm install
npm run dev                   # http://localhost:3000
```

## Deploy on Vercel
Import the repo (Framework: Next.js), add the env values above with `BACKEND_URL` = your backend's Vercel URL, and deploy. Then set the backend's `FRONTEND_URL` to this site's URL and redeploy the backend.

Google sign-in, Pusher chat and the AI are switched on from the **backend** env. The frontend picks them up automatically, so there's nothing extra to add here (apart from the Turnstile site key, if you use it).

## How it connects
- `src/app/api/[...path]/route.js` proxies `/api/*` to the backend, adding the secret API key and the visitor's IP. The key never reaches the browser.
- `src/middleware.js` + `src/lib/adminAuth.js` guard `/admin` (JWT cookie `milo_token` with the admin role). The backend checks again on every admin call.
- `src/context/RealtimeContext.js` provides live chat over Pusher, or falls back to auto-refresh.

## Structure
```
src/app/            pages: / explore ev space/[id] sell workspace messages account admin login register verify forgot-password
src/components/
  ui/               Button, Icon, Field, Chip, Tag, Tabs, StatusBadge, StatCard, EmptyState, Spinner, Stars, CheckGrid, FormMessage, SectionLabel
  layout/           Header, UserMenu, Footer, MobileTabBar, Logo, Toast
  home/             Hero, SearchCard, FeaturedSpaces, HowItWorks, EvBand, About, CtaBand
  browse/           BrowseView, MapPanel, MapArt
  space/            SpaceCard, SpaceGrid, SpaceImage, SaveButton, SpaceDetail, Gallery, InfoTile, OwnerCard, EnquiryCard, ReviewList, ReviewForm
  sell/             SellWizard (3 steps), StepBar, ListingPreview
  workspace/        WorkspaceView, EnquiryRow, OwnerRequestRow, ListingRow, AccountView
  auth/             AuthCard, LoginForm, RegisterForm, VerifyForm, ForgotForm, GoogleButton, Turnstile, Divider
  chat/             MessagesView, ConversationList, ChatWindow, MessageBubble
  admin/            AdminView + one tab per section
  ai/               AiAssistant, AiResultCard
public/brand/       Milo logos (dark-bg lime/white, light-bg black, mark)
```
Photos load from Unsplash and Cloudinary. Uploads are limited to 4 MB, checked before sending.
