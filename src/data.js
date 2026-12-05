export const profile = 'https://github.com/navidtahmaasbi';
export const projects = [
  {slug:'shop', title:'Shop', tech:'Android / Kotlin', mark:'shop.', style:'shop', description:'An Android project organized around a Kotlin application module.', detail:'Start in app/ to explore the application. The root Kotlin Gradle scripts and included wrapper define the build.'},
  {slug:'LoginBackendLaravel', title:'Login Backend', tech:'Backend / PHP', mark:'{ auth }', style:'auth', description:'A Laravel backend repository for a login application.', detail:'Explore routes/ for request entry points, app/ for application code, and database/ for the persistence layer. The repository includes an example environment file and PHPUnit configuration.'},
  {slug:'webflix', title:'Webflix', tech:'Web / TypeScript', mark:'Webflix', style:'film', description:'A TypeScript web project with a Remix application and Prisma configuration.', detail:'The application sits in app/. The repository also includes Cypress and Vitest configuration, a Dockerfile, and deployment settings.'}
];
export const url = path => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path;
