# Makefile for the 'jarombek-com' project
# Author: Andrew Jarombek
# Date: 1/21/2024

.PHONY: prereqs
prereqs: SHELL:=/bin/bash
prereqs:
	curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash \
	&& export NVM_DIR="$$HOME/.nvm" \
	&& [ -s "$$NVM_DIR/nvm.sh" ] && \. "$$NVM_DIR/nvm.sh" \
	&& [ -s "$$NVM_DIR/bash_completion" ] && \. "$$NVM_DIR/bash_completion" \
	&& nvm install v20.11.0 \
	&& nvm use v20.11.0

.PHONY: install
install: SHELL:=/bin/bash
install:
	export NVM_DIR="$$HOME/.nvm" \
	&& [ -s "$$NVM_DIR/nvm.sh" ] && \. "$$NVM_DIR/nvm.sh" \
	&& nvm use v20.11.0 \
	&& yarn

# Run the website locally at http://localhost:8080
.PHONY: run
run: SHELL:=/bin/bash
run:
	export NVM_DIR="$$HOME/.nvm" \
	&& [ -s "$$NVM_DIR/nvm.sh" ] && \. "$$NVM_DIR/nvm.sh" \
	&& nvm use v20.11.0 \
	&& yarn start

# Upload the production build in 'dist' to S3.  Files in 'dist/client' have hashed names, so browsers can cache them
# forever.  All other files are only cached by CloudFront, whose cache is cleared at the end.
.PHONY: deploy
deploy:
	yarn build
	aws s3 sync dist/client s3://jarombek.com/client --cache-control "public,max-age=31536000,immutable"
	aws s3 sync dist s3://jarombek.com --exclude "client/*" --delete --cache-control "public,max-age=0,s-maxage=31536000"
	aws cloudfront create-invalidation --paths "/*" \
		--distribution-id $$(terraform -chdir=../infra/app output -raw distribution_id)

lint:
	yarn lint

format:
	yarn prettier:write
