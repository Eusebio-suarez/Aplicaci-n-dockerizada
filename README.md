# Docker Compose


## Variables de entorno

El backend y la base de datos usan el archivo:

```bash
back/.env
```

Variables actuales:

```env
POSTGRES_DB=global_rent
POSTGRES_USER=global_rent_user
POSTGRES_PASSWORD=global_rent_password

DB_URL=jdbc:postgresql://db:5432/global_rent
DB_USER=global_rent_user
DB_PASSWORD=global_rent_password

CLOUDINARY_API_KEY=replace-with-cloudinary-api-key
CLOUDINARY_API_SECRET=replace-with-cloudinary-api-secret
CLOUDINARY_CLOUD_NAME=replace-with-cloudinary-cloud-name

MAIL_API_KEY=replace-with-mailjet-api-key
MAIL_SECRET=replace-with-mailjet-secret

SECRET_KEY=pu9LA0DDftdfbbD8SelNjxSQF3bxyi68
EXPIRATION=3600000
```

Paso 1:
Revisa `back/.env` antes de levantar los contenedores.

Paso 2:
Puedes usar las variables por defecto que ya estan definidas en `back/.env`.

Paso 3:
Si quieres cambiar algo, normalmente solo necesitas editar estas variables:

```env
POSTGRES_DB=
POSTGRES_USER=
POSTGRES_PASSWORD=
DB_URL=
DB_USER=
DB_PASSWORD=
SECRET_KEY=
EXPIRATION=
```

Paso 4:
Si no vas a usar Cloudinary o Mailjet al inicio, puedes dejar estos placeholders tal como estan y el backend igual podra iniciar:

```env
CLOUDINARY_API_KEY=replace-with-cloudinary-api-key
CLOUDINARY_API_SECRET=replace-with-cloudinary-api-secret
CLOUDINARY_CLOUD_NAME=replace-with-cloudinary-cloud-name
MAIL_API_KEY=replace-with-mailjet-api-key
MAIL_SECRET=replace-with-mailjet-secret
```


## Configuracion de Nginx

El frontend usa Nginx con esta configuracion:

```nginx
server {
    listen 80;
    server_name localhost;

    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://backend:8080/api/v1/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Comandos


Paso 1:
Descarga la imagen base de PostgreSQL.


```bash
docker compose pull
```

Paso 2:
Construye las imagenes del proyecto.

Rutas de build usadas por Docker Compose:

```text
./back
./front
```

Comando:

```bash
docker compose build
```

Paso 3:
Levanta todos los contenedores en segundo plano.

```bash
docker compose up -d --build
```

Paso 4:
Revisa que los contenedores esten arriba.

```bash
docker compose ps
```

## Consumo desde el host

Frontend:

```text
http://localhost
```

Backend:

```text
http://localhost:8080
```

Base de datos PostgreSQL:

```text
localhost:5432
```
