.PHONY: help build start stop restart shell push-gcp update-gcp

PORT=8080
IMAGE_NAME="univesp.pi20250-2-s3g3"

PROJECT_NAME=univesp-420315
SERVICE_NAME=univesp-pi20250s2g3
SERVICE_REGION=us-central1
container=$(docker ps -a -q --filter ancestor=${IMAGE_NAME} --format="{{.ID}}")

help: ## Print help.
	@awk 'BEGIN {FS = ":.*##"; printf "\nUsage:\n  make \033[36m<target>\033[0m\n\nTargets:\n"} /^[a-zA-Z_-]+:.*?##/ { printf "  \033[36m%-10s\033[0m %s\n", $$1, $$2 }' $(MAKEFILE_LIST)

build-app: ## Build Application
	@echo "Installing app dependencies..."
	cd src && npm install
	@echo "Building application..."
	cd src && npm run build

build: ## Build Application
	make build-app
	@docker build -t ${IMAGE_NAME} --no-cache . -f ./Dockerfile

start: ## Start container
	@echo "Starting container at http://localhost:${PORT}..."
	@docker run -e PORT=${PORT} -p ${PORT}:${PORT} ${IMAGE_NAME}

stop: ## Stop container
	@echo "Stopping container..."
	@docker rm $(shell docker stop $(shell docker ps -a -q --filter ancestor=${IMAGE_NAME} --format="{{.ID}}"))

restart: stop start ## Restart container

shell: ## SSH into container
	@docker exec -it $(shell docker ps -a -q --filter ancestor=${IMAGE_NAME} --format="{{.ID}}") /bin/ash

push-gcp: ##Push application image to Container Registry on GCP
	make build
	gcloud config set project ${PROJECT_NAME}
	docker tag ${IMAGE_NAME} gcr.io/${PROJECT_NAME}/${IMAGE_NAME}
	docker push gcr.io/${PROJECT_NAME}/${IMAGE_NAME}

create-gcr: ##Create Google Cloud Run Service with new image
	gcloud run deploy ${SERVICE_NAME} --image=gcr.io/${PROJECT_NAME}/${IMAGE_NAME}:latest --platform managed --region=${SERVICE_REGION} --allow-unauthenticated --cpu 1 --memory 512Mi --min-instances 0 --max-instances 2

update-gcr: ##Update Google Cloud Run Service with new image
	gcloud run services update ${SERVICE_NAME} --image=gcr.io/${PROJECT_NAME}/${IMAGE_NAME}:latest --region=${SERVICE_REGION}
