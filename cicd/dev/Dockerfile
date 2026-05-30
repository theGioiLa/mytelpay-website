FROM 10.201.213.71:8443/library/node:16.18.0 as node
WORKDIR /app
COPY . .
RUN whoami

RUN npm install --force
RUN npm run build
# Stage 2
FROM 10.201.213.71:8443/library/nginx:alpine
COPY --from=node /app/dist/mytelpay-website-v2 /usr/share/nginx/html
RUN chmod -R 755 /usr/share/nginx/html
