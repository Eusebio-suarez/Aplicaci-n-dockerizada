# GlobalRent

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.15.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Environment variables

The services use `API_URL` exported from [`src/environments/environment.ts`](/home/eusebiosuarez/Documentos/proyects/Global-Rent/src/environments/environment.ts). The files [`src/environments/environment.ts`](/home/eusebiosuarez/Documentos/proyects/Global-Rent/src/environments/environment.ts) and [`src/environments/environment.development.ts`](/home/eusebiosuarez/Documentos/proyects/Global-Rent/src/environments/environment.development.ts) are synchronized automatically from the environment variable `API_URL` before `start`, `build`, `watch`, and `test`.

Example `.env`:

```bash
API_URL=http://localhost:8080/api/v1
```

If you build a Docker image, `API_URL` can be overwritten by passing the environment variable during the build step, since `npm run build` regenerates the Angular `environment` files before the app compiles.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
