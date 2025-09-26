# ClickIn

A modern photography platform built with [Next.js](https://nextjs.org), featuring real-time search with Meilisearch, user authentication with Better Auth, and a beautiful UI built with Tailwind CSS and shadcn/ui.

## Features

- 📸 **Photo Sharing**: Upload and share your photography work
- 🔍 **Advanced Search**: Real-time search powered by Meilisearch
- 👤 **User Profiles**: Create detailed photographer profiles with portfolios
- 🏷️ **Tagging System**: Organize photos with custom tags and categories
- 🎨 **Modern UI**: Beautiful, responsive design with dark/light theme
- 🔐 **Authentication**: Secure user authentication with Better Auth
- 📱 **Mobile-First**: Optimized for all device sizes

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Database**: PostgreSQL with Drizzle ORM
- **Search**: Meilisearch for real-time search
- **Authentication**: Better Auth
- **UI Components**: shadcn/ui (Radix UI + Tailwind CSS)
- **Styling**: Tailwind CSS with CSS variables
- **Deployment**: Docker

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm
- Docker

### Quick Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com/pespantelis/clickin
   cd clickin
   ```

2. **Install dependencies:**

   ```bash
   pnpm install
   ```

3. **Set up environment variables:**

   Create a `.env` file in the root directory:

   ```bash
   # Database
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/clickin"

   # Meilisearch
   NEXT_PUBLIC_MEILISEARCH_HOST_URL="http://localhost:7700"
   NEXT_PUBLIC_MEILISEARCH_API_KEY=""
   MEILISEARCH_API_KEY=""

   # App
   NEXT_PUBLIC_APP_URL="http://localhost:3000"

   # Better Auth
   BETTER_AUTH_SECRET="your_secret_key_here"
   BETTER_AUTH_URL="http://localhost:3000"
   ```

4. **Initialize the project:**

   ```bash
   ./scripts/docker-dev.sh init
   ```

   This will:
   - Start Docker services (PostgreSQL + Meilisearch)
   - Push database schema
   - Initialize Meilisearch indexes
   - Set up everything needed for development

5. **Start the development server:**

   ```bash
   pnpm dev
   ```

6. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Docker Development Script

The project includes a convenient Docker development script (`scripts/docker-dev.sh`) for managing local services:

```bash
# Complete project initialization (services + DB + Meilisearch)
./scripts/docker-dev.sh init

# Start Docker services
./scripts/docker-dev.sh start

# Stop Docker services
./scripts/docker-dev.sh stop

# Restart services
./scripts/docker-dev.sh restart

# View service logs
./scripts/docker-dev.sh logs

# Destroy all data and containers (destructive!)
./scripts/docker-dev.sh destroy
```

### Database Seeding

To populate the database with sample data for development:

```bash
pnpm seed
```

This script will:

- Create 40 sample users with realistic profiles
- Generate 2-15 shots per user
- Populate both PostgreSQL and Meilisearch indexes
- Create realistic photography tags and metadata

### Available Scripts

```bash
# Development
pnpm dev              # Start development server with Turbopack
pnpm build            # Build for production
pnpm start            # Start production server

# Database
pnpm db:push          # Push schema changes to database
pnpm db:studio        # Open Drizzle Studio

# Data
pnpm seed             # Seed database with sample data

# Code Quality
pnpm lint             # Run ESLint
pnpm prettier         # Format code with Prettier
pnpm ts               # Type check with TypeScript
```

### Services

The project uses Docker Compose to run local services:

- **PostgreSQL** (Port 5432): Database with persistent storage
- **Meilisearch** (Port 7700): Search engine with web dashboard

Access the Meilisearch dashboard at [http://localhost:7700](http://localhost:7700)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
