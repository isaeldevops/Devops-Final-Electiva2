# Práctica final de DevOps con GitHub Actions

Aplicación web en Node.js que devuelve **Hola mundo** en la ruta `/`. Usa los módulos incorporados de Node.js y requiere Node.js 24.

## Ejecutar y probar en local

```console
npm ci
npm test
npm start
```

Abre [la aplicación local](http://localhost:3000). Las pruebas unitarias verifican la respuesta HTML y el estado 404 de una ruta desconocida. `npm ci` valida el archivo de bloqueo e instala las dependencias declaradas. Actualmente la aplicación solo usa la biblioteca estándar.

## Ejecutar en Docker

```console
docker build -t hola-mundo-devops .
docker run --rm -p 3000:3000 hola-mundo-devops
```

Abre [la aplicación en el contenedor](http://localhost:3000). La variable `PORT` permite cambiar el puerto que escucha el servidor.

## Configurar GitHub, Docker Hub y Render

1. Crea un repositorio vacío en GitHub y un repositorio público llamado `hola-mundo-devops` en Docker Hub. Genera un token de Docker Hub con permiso de escritura.
2. En GitHub, abre **Settings → Secrets and variables → Actions** y guarda el token como secreto `DOCKERHUB_TOKEN`. El flujo usa el repositorio de imágenes `isaeldevops/hola-mundo-devops`.
3. Conecta el repositorio local y sube `main`. Sustituye `TU_USUARIO` y `TU_REPOSITORIO` por los valores de GitHub.

   ```console
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```

4. Espera a que aparezca la etiqueta `latest` en Docker Hub. En esta primera ejecución, el paso de Render indicará que falta el hook.
5. En Render, crea un **Web Service** desde **Existing Image** con `docker.io/isaeldevops/hola-mundo-devops:latest`. Configura `/` como **Health Check Path**. Copia el **Deploy Hook** del servicio y guárdalo en los secretos de GitHub con el nombre `RENDER_DEPLOY_HOOK`. [Documentación de Render](https://render.com/docs/deploying-an-image)
6. En **Actions**, vuelve a ejecutar el flujo de `main`. Comprueba en Render que el despliegue figure como **Live** y que la URL pública muestre **Hola mundo**.

## Flujo de CI/CD

Cada push instala dependencias con `npm ci` y ejecuta las pruebas unitarias. Si pasan en `main`, el flujo construye la imagen, publica las etiquetas `latest` y el SHA del commit en Docker Hub, y solicita a Render que despliegue la etiqueta del commit. Los pull requests hacia `main` ejecutan las pruebas.
