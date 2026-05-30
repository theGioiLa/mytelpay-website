FROM 10.201.213.71:8443/library/node:18.20.4 as node
WORKDIR /app
COPY . .

RUN npm install --force
RUN npm run build

# Stage 2
FROM 10.201.213.71:8443/library/nginx:alpine
COPY --from=node /app/dist /usr/share/nginx/html
COPY cicd/dev/configmap-k8s/config.js /usr/share/nginx/html/config.js
COPY cicd/dev/entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh
RUN chmod -R 755 /usr/share/nginx/html
ENTRYPOINT ["/docker-entrypoint.sh"]
