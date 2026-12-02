COMPOSE ?= docker compose
RUN     := $(COMPOSE) run --rm tools
PROD_IMAGE ?= vocamaster:prod
PROD_PORT  ?= 8080
ARGS ?=

.DEFAULT_GOAL := help
.PHONY: help up down logs shell install data-fetch data-normalize data-enrich data-validate data-all test typecheck build prod prod-stop

help: ## Liệt kê các lệnh
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36mmake %-16s\033[0m %s\n", $$1, $$2}'

.env:
	cp .env.example .env
	@echo "Đã tạo .env từ .env.example — hãy điền ANTHROPIC_API_KEY nếu cần."

up: .env ## Chạy dev server (http(s)://localhost:5173)
	$(COMPOSE) up -d --build app
	@echo "VocaMaster đang chạy: http://localhost:5173 (hoặc https:// nếu DEV_HTTPS=1). Xem log: make logs"

down: ## Dừng container
	$(COMPOSE) down

logs: ## Xem log dev server
	$(COMPOSE) logs -f app

shell: .env ## Mở shell trong container tools
	$(RUN) bash

install: .env ## Cài/cập nhật thư viện (npm install) trong container
	$(RUN) npm install

data-fetch: .env ## Tải dữ liệu gốc vào data/raw
	$(RUN) npm run data:fetch -- $(ARGS)

data-normalize: .env ## Chuẩn hóa dữ liệu gốc
	$(RUN) npm run data:normalize -- $(ARGS)

data-enrich: .env ## Làm giàu bằng Claude API (vd: make data-enrich ARGS="--level A2 --limit 30")
	$(RUN) npm run data:enrich -- $(ARGS)

data-validate: .env ## Kiểm tra dữ liệu, xuất data/report.md
	$(RUN) npm run data:validate -- $(ARGS)

test: .env ## Chạy unit test (Vitest)
	$(RUN) npm test

typecheck: .env ## Kiểm tra kiểu TypeScript
	$(RUN) npm run typecheck

build: .env ## Build production vào dist/
	$(RUN) npm run build

prod: ## Build image nginx production và chạy ở cổng $(PROD_PORT)
	docker build -f Dockerfile.prod --build-arg VITE_DEXIE_CLOUD_URL=$$(grep -s '^VITE_DEXIE_CLOUD_URL=' .env | cut -d= -f2-) -t $(PROD_IMAGE) .
	-docker rm -f vocamaster-prod 2>/dev/null
	docker run -d --name vocamaster-prod -p $(PROD_PORT):80 $(PROD_IMAGE)
	@echo "Bản production: http://localhost:$(PROD_PORT)"

prod-stop: ## Dừng container production
	-docker rm -f vocamaster-prod
