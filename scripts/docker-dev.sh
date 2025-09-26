#!/bin/bash

set -e

case "$1" in
  "init")
    echo "🚀 Complete project initialization..."
    echo ""
    echo "📦 Starting Docker services..."
    docker-compose up -d
    echo ""
    echo "⏳ Waiting for services to be ready..."
    
    # Wait for PostgreSQL
    printf "  • Waiting for PostgreSQL..."
    until docker-compose exec -T postgres pg_isready -U postgres -d clickin > /dev/null 2>&1; do
      sleep 2
    done
    echo " ✅"
    
    # Wait for Meilisearch
    printf "  • Waiting for Meilisearch..."
    until curl -f http://localhost:7700/health > /dev/null 2>&1; do
      sleep 2
    done
    echo " ✅"

    echo ""
    echo "🗄️  Pushing database schema..."
    pnpm db:push
    echo ""
    echo "🔧 Initializing Meilisearch indexes..."
    sh ./scripts/meilisearch.sh
    echo ""
    echo "✅ Project initialization completed!"
    echo ""
    echo "🎯 Next steps:"
    echo "  • Start development server: pnpm dev"
    echo "  • View Meilisearch dashboard: http://localhost:7700"
    echo "  • Check service status: docker-compose ps"
    ;;
  "start")
    echo "🚀 Starting Docker services..."
    docker-compose up -d
    echo "✅ Services started!"
    echo "📊 PostgreSQL: http://localhost:5432"
    echo "🔍 Meilisearch: http://localhost:7700"
    ;;
  "stop")
    echo "🛑 Stopping Docker services..."
    docker-compose down
    echo "✅ Services stopped!"
    ;;
  "restart")
    echo "🔄 Restarting Docker services..."
    docker-compose restart
    echo "✅ Services restarted!"
    ;;
  "logs")
    echo "📋 Showing Docker logs..."
    docker-compose logs -f
    ;;
  "destroy")
    echo "💥 Destroying all data and containers..."
    echo "⚠️  This will delete ALL data (database, indexes, containers)..."
    read -p "Are you sure you want to destroy everything? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
      echo "🗑️  Stopping and removing containers..."
      docker-compose down -v
      echo "🧹 Removing volumes..."
      docker volume prune -f
      echo "✅ Everything destroyed!"
      echo ""
      echo "💡 To start fresh, run: $0 init"
    else
      echo "❌ Destruction cancelled"
    fi
    ;;
  *)
    echo "🐳 Docker Development Helper"
    echo ""
    echo "Usage: $0 {init|start|stop|restart|logs|destroy}"
    echo ""
    echo "Commands:"
    echo "  init              Complete project setup (services + DB + Meilisearch)"
    echo "  start             Start Docker services"
    echo "  stop              Stop Docker services"
    echo "  restart           Restart Docker services"
    echo "  logs              Show service logs"
    echo "  destroy           Destroy all data and containers (destructive!)"
    ;;
esac
