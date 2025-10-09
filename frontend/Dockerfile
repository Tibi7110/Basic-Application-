FROM nexus-lss4.lenovo-summer-school.net/node:24-alpine as build

WORKDIR /app

COPY package*.json ./

RUN npm install

RUN npm install -g @angular/cli

COPY . .

RUN ng build --configuration=production

FROM nexus-lss4.lenovo-summer-school.net/nginx:1.29

RUN rm -rf /usr/share/nginx/html && mkdir -p /usr/share/nginx/html

COPY --from=build app/dist/foodvo/* /usr/share/nginx/html/

EXPOSE 80