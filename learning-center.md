# Learning Center — Guía de Desarrollo Angular

## Tabla de Contenidos

1. [Crear proyecto Angular desde WebStorm](#crear-proyecto-angular-desde-webstorm)
2. [Crear proyecto Angular desde Terminal](#crear-proyecto-angular-desde-terminal)
3. [Actualizar package.json](#actualizar-packagejson)
4. [Crear user-stories.md](#crear-user-storiesmd)
5. [Crear class-diagram.puml](#crear-class-diagrampuml)
6. [Actualizar README.md](#actualizar-readmemd)
7. [Crear LICENSE.md](#crear-licensemd)
8. [Instalar Angular Material](#instalar-angular-material)
9. [Configurar Fake API con json-server](#configurar-fake-api-con-json-server)
10. [Agregar Variables de Entorno](#agregar-variables-de-entorno)
11. [Configurar i18n](#configurar-i18n)
12. [Crear Componente LanguageSwitcher](#crear-componente-languageswitcher)
13. [Crear Vista Home](#crear-vista-home)
14. [Crear Vista About](#crear-vista-about)
15. [Crear Vista PageNotFound](#crear-vista-pagenotfound)
16. [Crear Componente FooterContent](#crear-componente-footercontent)
17. [Crear Componente Layout](#crear-componente-layout)
18. [Actualizar app.routes.ts](#actualizar-approutests)
19. [Actualizar App Component](#actualizar-app-component)
20. [Crear Interfaz Base Entity](#crear-interfaz-base-entity)
21. [Crear Entidad Category](#crear-entidad-category)
22. [Crear Entidad Course](#crear-entidad-course)
23. [Crear Base Response](#crear-base-response)
24. [Crear Base Assembler](#crear-base-assembler)
25. [Crear BaseApi Endpoint](#crear-baseapi-endpoint)
26. [Crear BaseApi](#crear-baseapi)
27. [Crear Categories Response](#crear-categories-response)
28. [Crear Courses Response](#crear-courses-response)
29. [Crear Category Assembler](#crear-category-assembler)
30. [Crear Course Assembler](#crear-course-assembler)
31. [Crear CategoriesApi Endpoint](#crear-categoriesapi-endpoint)
32. [Crear CoursesApi Endpoint](#crear-coursesapi-endpoint)
33. [Crear LearningApi](#crear-learningapi)
34. [Crear LearningStore](#crear-learningstore)
35. [Crear Componente CategoryForm](#crear-componente-categoryform)
36. [Crear Componente CategoryList](#crear-componente-categorylist)
37. [Crear Componente CourseForm](#crear-componente-courseform)
38. [Crear Componente CourseList](#crear-componente-courselist)
39. [Crear learning.routes.ts](#crear-learningroutests)
40. [MockAPI](#mockapi)
41. [Deployment](#deployment)
42. [Descripción del Repositorio](#descripción-del-repositorio)

---

## Crear proyecto Angular desde WebStorm

- Click **File → New → Project...**
- En la ventana *New Project*, seleccionar **Angular CLI** del panel izquierdo.
- Configurar el proyecto y hacer click en **Create**.

---

## Crear proyecto Angular desde Terminal

Asegúrate de guardar el proyecto directamente en la carpeta `alumnos` para evitar problemas de permisos.

```bash
ng new learning-center --defaults --standalone
cd learning-center
webstorm .
```

**Commit**

```bash
git add .
git commit -m "chore: initial commit."
```

---

## Actualizar package.json

Agregar o reemplazar los siguientes campos de metadatos en `package.json`:

```json
"name": "learning-center",
"version": "1.0.0",
"description": "ACME Learning Center Application",
"author": "Open-Source Applications Development Team",
"license": "MIT",
```

**Commit**

```bash
git add .
git commit -m "chore: update package.json."
```

---

## Crear user-stories.md

- Click derecho sobre el proyecto `learning-center` → **New → Directory**
- Ingresar el nombre `docs` y presionar Enter
- Click derecho sobre la carpeta `docs` → **New → File**
- Nombrar el archivo `user-stories.md` y presionar Enter
- Agregar el siguiente contenido:

```markdown
# Learning Center Application User Stories

## Overview

This document presents the user stories for the Learning Center
application. The roles involved include Learning Managers and Course
Organizers. The application supports functionalities such as category
and course management, language switching, error handling, and navigation.

## US001: Category Creation and Maintenance

**Title:** Manage Categories for Course Organization

**Description:**
_As a Learning Manager, I want to manage categories so that courses can be organized effectively._

**Acceptance Criteria:**
- Given the Learning Manager provides a valid category name, when the Learning Manager creates the category, then the system stores the new category.
- Given an existing category, when the Learning Manager updates the category name, then the system saves the changes.
- Given an existing category, when the Learning Manager deletes the category, then the system removes the category.
- Given the Learning Manager requests categories, when the system retrieves categories, then the system provides the stored categories.
- Given a course is associated with a category, when the Learning Manager manages the course, then the system maintains the relationship between course and category.

---

## US002: Course Creation and Maintenance

**Title:** Manage Courses and Their Classification

**Description:**
_As a Course Organizer, I want to manage courses so that learning materials are available and organized._

**Acceptance Criteria:**
- Given the Course Organizer provides a valid course title and associated category, when the Course Organizer creates the course, then the system stores the new course.
- Given an existing course, when the Course Organizer updates the course title or associated category, then the system saves the changes.
- Given an existing course, when the Course Organizer deletes the course, then the system removes the course.
- Given the Course Organizer requests courses, when the system retrieves courses, then the system provides the stored courses.
- Given a course is linked to a category, when the Course Organizer manages the course, then the system maintains the classification.

---

## US003: Language Switching

**Title:** Change Application Language

**Description:**
_As a user, I want to switch the application language so that I can use it in my preferred language._

**Acceptance Criteria:**
- Given language resources are available, when the user selects a language, then the system loads the corresponding language resources.
- Given the user changes the language, when the system updates content, then all text content reflects the selected language.
- Given the user sets a language preference, when the session persists, then the system maintains the selected language for the duration of the session.

---

## US004: Error Handling

**Title:** Handle Errors Gracefully

**Description:**
_As a user, I want the system to handle errors gracefully so that I am informed of issues without disruption._

**Acceptance Criteria:**
- Given an operation fails, when the system detects the error, then the system logs the error.
- Given an operation fails, when the system processes the failure, then the system provides feedback about the failure.
- Given an error occurs, when the system handles the error, then the system maintains data integrity.

---

## US005: Navigation and Routing

**Title:** Navigate Between Application Views

**Description:**
_As a user, I want to navigate between different views so that I can access all features of the application._

**Acceptance Criteria:**
- Given a defined route is accessed, when the system processes the navigation, then the system loads the corresponding view.
- Given an unknown route is processed, when the system handles the navigation, then the system displays a not-found view.
```

**Commit**

```bash
git add .
git commit -m "docs: add user stories."
```

---

## Crear class-diagram.puml

- Click derecho sobre la carpeta `docs` → **New → PlantUML File**
- Nombrar el archivo `class-diagram.puml` y presionar Enter
- Agregar el siguiente código PlantUML:

```plantuml
@startuml
' Learning Center Application - Domain-Driven Design Class Diagram
' (LearningApi Added, AppComponent Included)

package "app" {
  package "learning" {
    package "domain.model" {
      class Category <<Entity>> {
        +name: string
        +getName(): string
        +setName(name: string): void
      }
      class Course <<Entity>> {
        +title: string
        +category: Category
        +getTitle(): string
        +setTitle(title: string): void
        +getCategory(): Category
        +setCategory(category: Category): void
      }
      Category "1" <|-- "*" Course : contains
    }

    package "infrastructure" {
      class CategoriesApiEndpoint {
        // Inherits all methods and attributes from BaseApiEndpoint
      }
      class CoursesApiEndpoint {
        // Inherits all methods and attributes from BaseApiEndpoint
      }
      class LearningApi {
        -coursesEndpoint: CoursesApiEndpoint
        -categoriesEndpoint: CategoriesApiEndpoint
        +getCourses(): Observable<Course[]>
        +getCourse(id: number): Observable<Course>
        +createCourse(course: Course): Observable<Course>
        // ...other methods for categories...
      }
      class CategoryAssembler <<Assembler>> {
        +toEntitiesFromResponse(response: CategoriesResponse): Category[]
        +toEntityFromResource(resource: CategoryResource): Category
        +toResourceFromEntity(entity: Category): CategoryResource
      }
      class CourseAssembler <<Assembler>> {
        +toEntitiesFromResponse(response: CoursesResponse): Course[]
        +toEntityFromResource(resource: CourseResource): Course
        +toResourceFromEntity(entity: Course): CourseResource
      }

      CategoryAssembler --|> app.shared.infrastructure.BaseAssembler : implements
      CourseAssembler --|> app.shared.infrastructure.BaseAssembler : implements
      CategoryAssembler --> Category : converts to/from
      CourseAssembler --> Course : converts to/from
      CategoriesApiEndpoint --> CategoryAssembler : uses for conversion
      CoursesApiEndpoint --> CourseAssembler : uses for conversion
      CategoriesApiEndpoint --|> app.shared.infrastructure.BaseApiEndpoint : extends
      CoursesApiEndpoint --|> app.shared.infrastructure.BaseApiEndpoint : extends
      LearningApi --|> app.shared.infrastructure.BaseApi : extends
      LearningApi --> CoursesApiEndpoint : delegates to
      LearningApi --> CategoriesApiEndpoint : delegates to
    }

    package "application" {
      class LearningStore <<Store>> {
        +categories: Category[]
        +courses: Course[]
        +getCategories(): Category[]
        +getCourses(): Course[]
        +addCategory(category: Category): void
        +addCourse(course: Course): void
        +updateCategory(category: Category): void
        +updateCourse(course: Course): void
        +removeCategory(categoryId: string): void
        +removeCourse(courseId: string): void
      }
      LearningStore --> Category : manages
      LearningStore --> Course : manages
    }

    package "presentation.views" {
      class CategoryForm <<Component>> {
        +store: LearningStore
        +isEdit: boolean
        +categoryId: number | null
        +submit(): void
      }
      class CategoryList <<Component>> {
        +store: LearningStore
        +displayedColumns: string[]
        +editCategory(id: number): void
        +deleteCategory(id: number): void
        +navigateToNew(): void
        +ngAfterViewChecked(): void
      }
      class CourseForm <<Component>> {
        +store: LearningStore
        +categories: any
        +isEdit: boolean
        +courseId: number | null
      }
      class CourseList <<Component>> {
        +store: LearningStore
        +displayedColumns: string[]
        +editCourse(id: number): void
        +deleteCourse(id: number): void
        +navigateToNew(): void
        +ngAfterViewChecked(): void
      }
      CategoryForm ..> LearningStore : uses
      CategoryList ..> LearningStore : uses
      CourseForm ..> LearningStore : uses
      CourseList ..> LearningStore : uses
    }
  }

  package "shared" {
    package "infrastructure" {
      abstract class BaseApiEndpoint {
        -http: HttpClient
        -endpointUrl: string
        -assembler: BaseAssembler
        +getAll(): Observable<BaseEntity[]>
        +getById(id: number): Observable<BaseEntity>
        +create(entity: BaseEntity): Observable<BaseEntity>
        +update(entity: BaseEntity, id: number): Observable<BaseEntity>
        +delete(id: number): Observable<void>
        #handleError(operation: string): (error: HttpErrorResponse) => Observable<never>
      }
      class BaseApi {
        +request(endpoint: string): any
      }
      interface BaseAssembler <<Assembler>> {
        +toEntitiesFromResponse(response: BaseResponse): BaseEntity[]
        +toEntityFromResource(resource: BaseResource): BaseEntity
        +toResourceFromEntity(entity: BaseEntity): BaseResource
      }
      class BaseEntity <<Entity>> {
        +id: string
        +getId(): string
        +setId(id: string): void
      }
      BaseApiEndpoint --> BaseApi : uses
      BaseApi --> BaseAssembler : uses
      BaseAssembler --> BaseEntity : converts to/from
    }

    package "presentation.components" {
      class FooterContent <<Component>> {}
      class LanguageSwitcher <<Component>> {
        +currentLang: string
        +languages: string[]
        +useLanguage(language: string): void
      }
      class Layout <<Component>> {
        +options: {link: string, label: string}[]
      }
    }

    package "presentation.views" {
      class About <<Component>> {}
      class Home <<Component>> {}
      class PageNotFound <<Component>> {
        +invalidPath: string
        +ngOnInit(): void
        +navigateToHome(): void
      }
    }

    Layout --> FooterContent : includes
    Layout --> LanguageSwitcher : includes
    Layout --> About : includes
    Layout --> Home : includes
    Layout --> PageNotFound : includes
  }

  class AppComponent <<Component>> {
    // Main application shell component
  }
  AppComponent --> app.shared.presentation.components.Layout : uses
}
@enduml
```

**Commit**

```bash
git add .
git commit -m "docs: add class diagram."
```

---

## Actualizar README.md

Reemplazar `README.md` con el siguiente contenido:

````markdown
# ACME Learning Center Application (`learning-center`)

## Overview

`learning-center` is an Angular 21 client application for managing learning information in the ACME Learning Center domain. The current implementation focuses on maintaining categories and courses, with the codebase organized around bounded contexts and layered responsibilities.

In development mode, the application consumes a local fake API exposed through `json-server`. The frontend is configured to call `http://localhost:3000/api/v1` for learning resources.

## Features

- Category maintenance with create, read, update, and delete behavior
- Course maintenance with create, read, update, and delete behavior
- Course-to-category association through category selection
- Internationalization with English and Spanish resources using `ngx-translate`
- Client-side navigation with Angular Router
- HTTP communication through Angular `HttpClient`
- Angular Material-based presentation components
- Layered organization by bounded context: `learning`, `iam`, `shared`

## Current Scope

The currently enabled application routes expose: `home`, `about`, `learning/categories`, `learning/courses`.

The codebase also contains an `iam` bounded context, including routes, store, interceptor, and endpoint classes. However, IAM routes are currently not enabled in `src/app/app.routes.ts`, so authentication is present in the codebase but not active in the running application.

## Architecture Overview

```
src/app/
├── learning/
│   ├── domain/
│   ├── application/
│   ├── infrastructure/
│   └── presentation/
├── iam/
│   ├── domain/
│   ├── application/
│   ├── infrastructure/
│   └── presentation/
└── shared/
    ├── domain/
    ├── infrastructure/
    └── presentation/
```

## Technologies

- Angular 21 / TypeScript / RxJS
- Angular Router / Angular HttpClient / Angular Material
- `ngx-translate` / `json-server` / PlantUML

## Documentation

- User Stories: [`docs/user-stories.md`](docs/user-stories.md)
- Class Diagram: [`docs/class-diagram.puml`](docs/class-diagram.puml)

## Prerequisites

- Node.js / npm

## Installation

```bash
npm install
```

## Running the Application

```bash
npm start
```

Disponible en: `http://localhost:4200/`

## Starting the Fake API

```bash
# Option 1: desde la raíz del proyecto
npx json-server --watch server/db.json --routes server/routes.json --port 3000

# Option 2: usando el script provisto
cd server
sh start.sh
```

## Development Workflow

```bash
npx json-server --watch server/db.json --routes server/routes.json --port 3000
npm start
```

## Available Scripts

```bash
npm start
npm run build
npm run watch
npm test
```

## Fake API Notes

- Provee recursos de learning para `categories` y `courses`.
- El entorno de desarrollo mapea `/api/v1/*` a través de `server/routes.json`.
- Los paths de endpoints IAM existen en la configuración de entorno pero no están respaldados por datos en `server/db.json`.

## Project Notes

- Los archivos de traducción están en `public/i18n/`.
- La URL base de la API de desarrollo está definida en `src/environments/environment.development.ts`.
- El entorno de producción apunta a `http://localhost:8080/api/v1`.
````

**Commit**

```bash
git add .
git commit -m "docs: update README.md."
```

---

## Crear LICENSE.md

- Click derecho sobre el proyecto → **New → File**
- Nombrar el archivo `LICENSE.md` y presionar Enter
- Agregar el siguiente contenido:

```
MIT License

Copyright (c) 2026 Open-Source Applications Development Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

**Commit**

```bash
git add .
git commit -m "docs: add LICENSE.md."
```

---

## Instalar Angular Material

```bash
ng add @angular/material
```

Reemplazar `styles.css` con:

```css
@import './material-theme.scss';

html, body {
  height: 100%;
}
body {
  margin: 0;
  font-family: Roboto, "Helvetica Neue", sans-serif;
}
.container-with-spacing {
  margin: 10px;
}
```

Reemplazar `material-theme.scss` con:

```scss
@use '@angular/material' as mat;

@include mat.core();

:root {
  @include mat.toolbar-overrides((
    container-background-color: slategray,
    container-text-color: white
  ));
}

html {
  @include mat.theme((
    color: (
      primary: mat.$azure-palette,
      tertiary: mat.$blue-palette,
    ),
    typography: Roboto,
    density: 0,
  ));
}

body {
  color-scheme: light;
  background-color: var(--mat-sys-surface);
  color: var(--mat-sys-on-surface);
  font: var(--mat-sys-body-medium);
  margin: 0;
}
```

**Commit**

```bash
git add .
git commit -m "chore: integrate angular material and update styles."
```

---

## Configurar Fake API con json-server

```bash
npm i -g json-server@0.17.4
```

- Click derecho sobre el proyecto → **New → File**
- Ingresar `server/db.json` y presionar Enter
- Agregar el siguiente contenido:

```json
{
  "categories": [
    { "id": 1, "name": "Java" },
    { "id": 2, "name": "Spring Boot" },
    { "id": 3, "name": "TypeScript" },
    { "id": 4, "name": "Angular" },
    { "id": 5, "name": "RESTful" }
  ],
  "courses": [
    { "id": 1,  "title": "Java for Beginners",                      "description": "An introductory course to Java programming language.",           "categoryId": 1 },
    { "id": 2,  "title": "Advanced Java Concepts",                  "description": "A deep dive into advanced Java programming topics.",             "categoryId": 1 },
    { "id": 3,  "title": "Spring Boot Fundamentals",                "description": "Learn the basics of Spring Boot framework.",                    "categoryId": 2 },
    { "id": 4,  "title": "Building RESTful APIs with Spring Boot",  "description": "Create robust RESTful APIs using Spring Boot.",                 "categoryId": 2 },
    { "id": 5,  "title": "TypeScript Essentials",                   "description": "Get started with TypeScript and its features.",                 "categoryId": 3 },
    { "id": 6,  "title": "Advanced TypeScript",                     "description": "Explore advanced concepts in TypeScript programming.",           "categoryId": 3 },
    { "id": 7,  "title": "Angular for Beginners",                   "description": "An introductory course to Angular framework.",                  "categoryId": 4 },
    { "id": 8,  "title": "Building SPAs with Angular",              "description": "Learn how to build Single Page Applications using Angular.",    "categoryId": 4 },
    { "id": 9,  "title": "RESTful Web Services",                    "description": "Understand the principles of RESTful web services.",            "categoryId": 5 },
    { "id": 10, "title": "Consuming RESTful APIs",                  "description": "Learn how to consume RESTful APIs in your applications.",       "categoryId": 5 },
    { "id": 11, "title": "Full-Stack Development with Java and Angular", "description": "Combine Java backend with Angular frontend for full-stack development.", "categoryId": 1 },
    { "id": 12, "title": "Microservices with Spring Boot",          "description": "Build microservices architecture using Spring Boot.",           "categoryId": 2 }
  ]
}
```

- Click derecho sobre la carpeta `server` → **New → File**
- Ingresar `routes.json` y presionar Enter

```json
{
  "/api/v1/*": "/$1"
}
```

**MAC** — crear `start.sh`:

```bash
json-server --watch db.json --routes routes.json
```

```bash
cd server
sh start.sh
```

**Windows** — crear `start.bat`:

```bat
json-server --watch db.json --routes routes.json
```

```bat
cd server
./start.bat
```

Verificar en: `http://localhost:3000/` y `http://localhost:3000/api/v1/courses`

**Commit**

```bash
git add .
git commit -m "feat(fake-api): add json-server and configure fake api."
```

---

## Agregar Variables de Entorno

```bash
ng g environments
```

Reemplazar `src/environments/environment.development.ts`:

```typescript
export const environment = {
  production: false,
  platformProviderApiBaseUrl: 'http://localhost:3000/api/v1',
  platformProviderCategoriesEndpointPath: '/categories',
  platformProviderCoursesEndpointPath: '/courses',
  logoProviderApiBaseUrl: 'https://img.logo.dev/',
  logoProviderPublishableKey: 'pk_MaaysUc_QNaCWpZNw7k5UA'
};
```

Reemplazar `src/environments/environment.ts`:

```typescript
export const environment = {
  production: true,
  platformProviderApiBaseUrl: 'http://localhost:3000/api/v1',
  platformProviderCategoriesEndpointPath: '/categories',
  platformProviderCoursesEndpointPath: '/courses',
  logoProviderApiBaseUrl: 'https://img.logo.dev/',
  logoProviderPublishableKey: 'pk_MaaysUc_QNaCWpZNw7k5UA'
};
```

**Commit**

```bash
git add .
git commit -m "feat(env): add environment configuration files for production and development."
```

---

## Configurar i18n

```bash
npm i @ngx-translate/core @ngx-translate/http-loader
```

- Click derecho sobre la carpeta `public` → **New → File**
- Ingresar `i18n/en.json` y agregar:

```json
{
  "option": { "home": "Home", "about": "About Us", "categories": "Categories", "courses": "Courses" },
  "about":  { "title": "About us", "content": "ACME Learning Center is an Education Platform, part of ACME Corporation." },
  "home":   { "title": "Welcome",  "content": "Welcome to ACME Learning Center." },
  "page-not-found": { "title": "Page not found", "content": "The path <strong>{{ invalid_path }}</strong> is not valid.", "go-home": "Go Home" },
  "footer": { "rights": "All rights reserved.", "powered-by": "Powered by", "and": "and" },
  "categories": { "list-title": "Categories", "id": "ID", "name": "Name", "actions": "Actions", "new": "New Category", "edit": "Edit", "delete": "Delete" },
  "category": {
    "new-title": "Create New Category", "edit-title": "Edit Category", "name": "Name",
    "create": "Create Category", "update": "Update Category", "cancel": "Cancel",
    "error": { "name-required": "Name is required" }
  },
  "courses": { "list-title": "Courses", "id": "ID", "title": "Title", "description": "Description", "category": "Category", "actions": "Actions", "new": "New Course", "edit": "Edit", "delete": "Delete" },
  "course": {
    "new-title": "Create New Course", "edit-title": "Edit Course",
    "title": "Title", "description": "Description", "category": "Category",
    "create": "Create Course", "update": "Update Course", "cancel": "Cancel",
    "error": { "title-required": "Title is required", "description-required": "Description is required", "category-required": "Category is required" }
  }
}
```

- Click derecho sobre la carpeta `i18n` → **New → File**
- Ingresar `es.json` y agregar:

```json
{
  "option": { "home": "Inicio", "about": "Acerca de", "categories": "Categorías", "courses": "Cursos" },
  "about":  { "title": "Acerca de nosotros", "content": "ACME Learning Center es una plataforma educativa, parte de ACME Corporation." },
  "home":   { "title": "Bienvenido", "content": "Bienvenido a ACME Learning Center." },
  "page-not-found": { "title": "Página no encontrada", "content": "La ruta <strong>{{ invalid_path }}</strong> es inválida.", "go-home": "Ir a Inicio" },
  "footer": { "rights": "Todos los derechos reservados.", "powered-by": "Desarrollado con", "and": "y" },
  "categories": { "list-title": "Categorías", "id": "ID", "name": "Nombre", "actions": "Acciones", "new": "Nueva Categoría", "edit": "Editar", "delete": "Eliminar" },
  "category": {
    "new-title": "Crear Nueva Categoría", "edit-title": "Editar Categoría", "name": "Nombre",
    "create": "Crear Categoría", "update": "Actualizar Categoría", "cancel": "Cancelar",
    "error": { "name-required": "El nombre es obligatorio" }
  },
  "courses": { "list-title": "Cursos", "id": "ID", "title": "Título", "description": "Descripción", "category": "Categoría", "actions": "Acciones", "new": "Nuevo Curso", "edit": "Editar", "delete": "Eliminar" },
  "course": {
    "new-title": "Crear Nuevo Curso", "edit-title": "Editar Curso",
    "title": "Título", "description": "Descripción", "category": "Categoría",
    "create": "Crear Curso", "update": "Actualizar Curso", "cancel": "Cancelar",
    "error": { "title-required": "El título es obligatorio", "description-required": "La descripción es obligatoria", "category-required": "La categoría es obligatoria" }
  }
}
```

---

## Crear Componente LanguageSwitcher

```bash
ng g c shared/presentation/components/LanguageSwitcher --skip-tests
```

**`language-switcher.ts`**

```typescript
import {Component, inject} from '@angular/core';
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'app-language-switcher',
  imports: [MatButtonToggleModule],
  templateUrl: './language-switcher.html',
  styleUrl: './language-switcher.css'
})
export class LanguageSwitcher {
  protected currentLang: string = 'en';
  protected languages: string[];
  private translate: TranslateService;

  constructor() {
    this.translate = inject(TranslateService);
    this.currentLang = this.translate.getCurrentLang();
    this.languages = [...this.translate.getLangs()];
  }

  useLanguage(language: string) {
    this.translate.use(language);
    this.currentLang = language;
  }
}
```

**`language-switcher.html`**

```html
<mat-button-toggle-group [value]="currentLang" appearance="standard"
                         aria-label="Preferred language" name="language">
  @for (language of languages; track language) {
    <mat-button-toggle [value]="language" [aria-label]="language"
                       (click)="useLanguage(language)">
      {{ language.toUpperCase() }}
    </mat-button-toggle>
  }
</mat-button-toggle-group>
```

**Commit**

```bash
git add .
git commit -m "feat(shared): add language-switcher component for language selection."
```

---

## Crear Vista Home

```bash
ng g c shared/presentation/views/Home --skip-tests
```

**`home.ts`**

```typescript
import {Component} from '@angular/core';
import {TranslatePipe} from '@ngx-translate/core';

@Component({
  selector: 'app-home',
  imports: [TranslatePipe],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {}
```

**`home.html`**

```html
<div class="container-with-spacing">
  <h1>{{ 'home.title' | translate }}</h1>
  <p>{{ 'home.content' | translate }}</p>
</div>
```

**Commit**

```bash
git add .
git commit -m "feat(home): add home component with initial structure and styles."
```

---

## Crear Vista About

```bash
ng g c shared/presentation/views/About --skip-tests
```

**`about.ts`**

```typescript
import {Component} from '@angular/core';
import {TranslatePipe} from '@ngx-translate/core';

@Component({
  selector: 'app-about',
  imports: [TranslatePipe],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {}
```

**`about.html`**

```html
<div class="container-with-spacing">
  <h1>{{ 'about.title' | translate }}</h1>
  <img src="/acme-logo.svg" class="logo"/>
  <p>{{ 'about.content' | translate }}</p>
</div>
```

**`about.css`**

```css
.logo {
  height: 10em;
}
```

**Commit**

```bash
git add .
git commit -m "feat(about): add about component with initial structure and styles."
```

---

## Crear Vista PageNotFound

```bash
ng g c shared/presentation/views/PageNotFound --skip-tests
```

**`page-not-found.ts`**

```typescript
import {Component, inject, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {MatButton} from '@angular/material/button';
import {TranslatePipe} from '@ngx-translate/core';

@Component({
  selector: 'app-page-not-found',
  imports: [MatButton, TranslatePipe],
  templateUrl: './page-not-found.html',
  styleUrl: './page-not-found.css'
})
export class PageNotFound implements OnInit {
  protected invalidPath: string = '';
  private route: ActivatedRoute = inject(ActivatedRoute);
  private router: Router = inject(Router);

  ngOnInit() {
    this.invalidPath = this.route.snapshot.url.map(url => url.path).join('/');
  }

  protected navigateToHome() {
    this.router.navigate(['home']).then();
  }
}
```

**`page-not-found.html`**

```html
<div class="container-with-spacing">
  <h1>{{ 'page-not-found.title' | translate }}</h1>
  <div [innerHTML]="'page-not-found.content' | translate: { invalid_path: invalidPath }"></div>
</div>
<button mat-button (click)="navigateToHome()">{{ 'page-not-found.go-home' | translate }}</button>
```

**Commit**

```bash
git add .
git commit -m "feat(shared): add page-not-found component with structure and navigation."
```

---

## Crear Componente FooterContent

```bash
ng g c shared/presentation/components/FooterContent --skip-tests
```

**`footer-content.ts`**

```typescript
import {Component} from '@angular/core';
import {TranslatePipe} from '@ngx-translate/core';

@Component({
  selector: 'app-footer-content',
  imports: [TranslatePipe],
  templateUrl: './footer-content.html',
  styleUrl: './footer-content.css'
})
export class FooterContent {}
```

**`footer-content.html`**

```html
<div class="footer-content">
  <p>Copyright &copy; 2026 ACME Studios. {{ 'footer.rights' | translate }}</p>
  <p>{{ 'footer.powered-by' | translate }}
    <a href="https://material.angular.dev/" target="_blank">Angular Material</a>
    {{ 'footer.and' | translate }}
    <a href="https://ngx-translate.org/" target="_blank">ngx-translate</a>
  </p>
</div>
```

**`footer-content.css`**

```css
.footer-content {
  position: absolute;
  bottom: 0;
  width: 100%;
  height: 80px;
  background-color: slategray;
  color: white;
  text-align: center;
  margin: 0;
  padding: 5px;
}
```

**Commit**

```bash
git add .
git commit -m "feat(layout): add footer-content component."
```

---

## Crear Componente Layout

```bash
ng g c shared/presentation/components/Layout --skip-tests
```

**`layout.ts`**

```typescript
import {Component, signal} from '@angular/core';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatButtonModule} from '@angular/material/button';
import {TranslatePipe} from '@ngx-translate/core';
import {LanguageSwitcher} from '../language-switcher/language-switcher';
import {FooterContent} from '../footer-content/footer-content';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, MatToolbarModule, MatButtonModule,
            RouterLinkActive, TranslatePipe, LanguageSwitcher, FooterContent],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {
  options = signal([
    {link: '/home',                label: 'option.home'},
    {link: '/about',               label: 'option.about'},
    {link: '/learning/categories', label: 'option.categories'},
    {link: '/learning/courses',    label: 'option.courses'}
  ]);
}
```

**`layout.html`**

```html
<mat-toolbar>
  <mat-toolbar-row>
    <h1>ACME Learning Center</h1>
    <div class="mat-spacer"></div>
    @for (option of options(); track option.label) {
      <a mat-button [routerLink]="option.link" routerLinkActive="active">
        {{ option.label | translate }}
      </a>
    }
    <app-language-switcher/>
  </mat-toolbar-row>
</mat-toolbar>
<router-outlet/>
<app-footer-content/>
```

**`layout.css`**

```css
.mat-spacer {
  flex: 1 1 auto;
}
```

**Commit**

```bash
git add .
git commit -m "feat(layout): add layout component with structure and navigation."
```

---

## Actualizar app.routes.ts

```typescript
import {Routes} from '@angular/router';
import {Home} from './shared/presentation/views/home/home';

const about = () =>
  import('./shared/presentation/views/about/about').then(m => m.About);

const pageNotFound = () =>
  import('./shared/presentation/views/page-not-found/page-not-found').then(m => m.PageNotFound);

const learningRoutes = () =>
  import('./learning/presentation/learning.routes').then(m => m.learningRoutes);

const baseTitle = 'ACME Learning Center';

// Public Routes version (until IAM is implemented)
export const routes: Routes = [
  { path: 'home',     component: Home,            title: `${baseTitle} - Home` },
  { path: 'about',    loadComponent: about,        title: `${baseTitle} - About` },
  { path: 'learning', loadChildren: learningRoutes },
  { path: '',         redirectTo: '/home',          pathMatch: 'full' },
  { path: '**',       loadComponent: pageNotFound,  title: `${baseTitle} - Page Not Found` },
];
```

**Commit**

```bash
git add .
git commit -m "chore: define app routes with lazy loading and page titles."
```

---

## Actualizar App Component

**`app.config.ts`**

```typescript
import {ApplicationConfig, provideBrowserGlobalErrorListeners} from '@angular/core';
import {provideRouter} from '@angular/router';
import {routes} from './app.routes';
import {provideHttpClient, withFetch, withInterceptors} from '@angular/common/http';
import {provideTranslateService} from '@ngx-translate/core';
import {provideTranslateHttpLoader} from '@ngx-translate/http-loader';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withFetch(), withInterceptors([])),
    provideTranslateService({
      loader: provideTranslateHttpLoader({ prefix: './i18n/', suffix: '.json' }),
      fallbackLang: 'en'
    }),
    provideRouter(routes)
  ]
};
```

**`app.ts`**

```typescript
import {Component, inject, signal} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';
import {Layout} from './shared/presentation/components/layout/layout';

@Component({
  selector: 'app-root',
  imports: [Layout],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('learning-center');
  private translate: TranslateService;

  constructor() {
    this.translate = inject(TranslateService);
    this.translate.addLangs(['en', 'es']);
    this.translate.use('en');
  }
}
```

**`app.html`**

```html
<app-layout/>
```

**Commit**

```bash
git add .
git commit -m "chore: add ngx-translate for internationalization support."
git add .
git commit -m "chore: clean up app.html by removing template content."
```

---

## Crear Interfaz Base Entity

```bash
ng g interface shared/infrastructure/BaseEntity
```

**`base-entity.ts`**

```typescript
export interface BaseEntity {
  id: number;
}
```

**Commit**

```bash
git add .
git commit -m "feat(shared): add base entity interface for standardized entity structure."
```

---

## Crear Entidad Category

```bash
ng g class learning/domain/model/Category --type=entity --skip-tests
```

**`category.entity.ts`**

```typescript
import {BaseEntity} from '../../../shared/infrastructure/base-entity';

export class Category implements BaseEntity {
  private _id: number;
  private _name: string;

  constructor(props: { id: number; name: string }) {
    this._id = props.id;
    this._name = props.name;
  }

  get id(): number { return this._id; }
  set id(value: number) { this._id = value; }

  get name(): string { return this._name; }
  set name(value: string) { this._name = value; }
}
```

**Commit**

```bash
git add .
git commit -m "feat(learning): add category entity model for learning context."
```

---

## Crear Entidad Course

```bash
ng g class learning/domain/model/Course --type=entity --skip-tests
```

**`course.entity.ts`**

```typescript
import {Category} from './category.entity';

export class Course {
  private _id: number;
  private _title: string;
  private _description: string;
  private _categoryId: number;
  private _category: Category | null;

  constructor(course: { id: number; title: string; description: string; categoryId: number; category?: Category | null }) {
    this._id = course.id;
    this._title = course.title;
    this._description = course.description;
    this._categoryId = course.categoryId;
    this._category = course.category ?? null;
  }

  get id(): number { return this._id; }
  set id(value: number) { this._id = value; }

  get title(): string { return this._title; }
  set title(value: string) { this._title = value; }

  get description(): string { return this._description; }
  set description(value: string) { this._description = value; }

  get categoryId(): number { return this._categoryId; }
  set categoryId(value: number) { this._categoryId = value; }

  get category(): Category | null { return this._category; }
  set category(value: Category | null) { this._category = value; }
}
```

**Commit**

```bash
git add .
git commit -m "feat(courses): add course entity model for learning context."
```

---

## Crear Base Response

```bash
ng g interface shared/infrastructure/BaseResponse
```

**`base-response.ts`**

```typescript
export interface BaseResponse {}

export interface BaseResource {
  id: number;
}
```

**Commit**

```bash
git add .
git commit -m "feat(shared): add base response and resource interfaces."
```

---

## Crear Base Assembler

```bash
ng g interface shared/infrastructure/BaseAssembler
```

**`base-assembler.ts`**

```typescript
import {BaseResource, BaseResponse} from './base-response';
import {BaseEntity} from './base-entity';

export interface BaseAssembler<
  TEntity extends BaseEntity,
  TResource extends BaseResource,
  TResponse extends BaseResponse
> {
  toEntityFromResource(resource: TResource): TEntity;
  toResourceFromEntity(entity: TEntity): TResource;
  toEntitiesFromResponse(response: TResponse): TEntity[];
}
```

**Commit**

```bash
git add .
git commit -m "feat(shared): add base assembler interface for entity-resource conversions."
```

---

## Crear BaseApi Endpoint

```bash
ng g class shared/infrastructure/BaseApiEndpoint --skip-tests
```

**`base-api-endpoint.ts`**

```typescript
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import {BaseEntity} from './base-entity';
import {BaseResource, BaseResponse} from './base-response';
import {BaseAssembler} from './base-assembler';

export abstract class BaseApiEndpoint<
  TEntity extends BaseEntity,
  TResource extends BaseResource,
  TResponse extends BaseResponse,
  TAssembler extends BaseAssembler<TEntity, TResource, TResponse>
> {
  protected constructor(
    protected http: HttpClient,
    protected endpointUrl: string,
    protected assembler: TAssembler
  ) {}

  getAll(): Observable<TEntity[]> {
    return this.http.get<TResponse | TResource[]>(this.endpointUrl).pipe(
      map(response => {
        if (Array.isArray(response)) {
          return response.map(resource => this.assembler.toEntityFromResource(resource));
        }
        return this.assembler.toEntitiesFromResponse(response as TResponse);
      }),
      catchError(this.handleError('Failed to fetch entities'))
    );
  }

  getById(id: number): Observable<TEntity> {
    return this.http.get<TResource>(`${this.endpointUrl}/${id}`).pipe(
      map(resource => this.assembler.toEntityFromResource(resource)),
      catchError(this.handleError('Failed to fetch entity'))
    );
  }

  create(entity: TEntity): Observable<TEntity> {
    const resource = this.assembler.toResourceFromEntity(entity);
    return this.http.post<TResource>(this.endpointUrl, resource).pipe(
      map(created => this.assembler.toEntityFromResource(created)),
      catchError(this.handleError('Failed to create entity'))
    );
  }

  update(entity: TEntity, id: number): Observable<TEntity> {
    const resource = this.assembler.toResourceFromEntity(entity);
    return this.http.put<TResource>(`${this.endpointUrl}/${id}`, resource).pipe(
      map(updated => this.assembler.toEntityFromResource(updated)),
      catchError(this.handleError('Failed to update entity'))
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpointUrl}/${id}`).pipe(
      catchError(this.handleError('Failed to delete entity'))
    );
  }

  protected handleError(operation: string) {
    return (error: HttpErrorResponse): Observable<never> => {
      let errorMessage = operation;
      if (error.status === 404) {
        errorMessage = `${operation}: Resource not found`;
      } else if (error.error instanceof ErrorEvent) {
        errorMessage = `${operation}: ${error.error.message}`;
      } else {
        errorMessage = `${operation}: ${error.statusText || 'Unexpected error'}`;
      }
      return throwError(() => new Error(errorMessage));
    };
  }
}
```

**Commit**

```bash
git add .
git commit -m "feat(shared): add base API endpoint for generic crud operations."
```

---

## Crear BaseApi

```bash
ng g class shared/infrastructure/BaseApi --skip-tests
```

**`base-api.ts`**

```typescript
export abstract class BaseApi {
  // Child classes compose endpoint instances
}
```

**Commit**

```bash
git add .
git commit -m "feat(shared): add abstract base api class for api endpoint composition."
```

---

## Crear Categories Response

```bash
ng g interface learning/infrastructure/CategoriesResponse
```

**`categories-response.ts`**

```typescript
import {BaseResource, BaseResponse} from '../../shared/infrastructure/base-response';

export interface CategoryResource extends BaseResource {
  id: number;
  name: string;
}

export interface CategoriesResponse extends BaseResponse {
  categories: CategoryResource[];
}
```

**Commit**

```bash
git add .
git commit -m "feat(learning): add categories response resource for api integration."
```

---

## Crear Courses Response

```bash
ng g interface learning/infrastructure/CoursesResponse
```

**`courses-response.ts`**

```typescript
import {BaseResource, BaseResponse} from '../../shared/infrastructure/base-response';

export interface CourseResource extends BaseResource {
  id: number;
  title: string;
  description: string;
  categoryId: number;
}

export interface CoursesResponse extends BaseResponse {
  courses: CourseResource[];
}
```

**Commit**

```bash
git add .
git commit -m "feat(learning): add courses response resource for api integration."
```

---

## Crear Category Assembler

```bash
ng g class learning/infrastructure/CategoryAssembler --skip-tests
```

**`category-assembler.ts`**

```typescript
import {BaseAssembler} from '../../shared/infrastructure/base-assembler';
import {Category} from '../domain/model/category.entity';
import {CategoriesResponse, CategoryResource} from './categories-response';

export class CategoryAssembler implements BaseAssembler<Category, CategoryResource, CategoriesResponse> {
  toEntitiesFromResponse(response: CategoriesResponse): Category[] {
    return response.categories.map(resource => this.toEntityFromResource(resource as CategoryResource));
  }

  toEntityFromResource(resource: CategoryResource): Category {
    return new Category({ id: resource.id, name: resource.name });
  }

  toResourceFromEntity(entity: Category): CategoryResource {
    return { id: entity.id, name: entity.name } as CategoryResource;
  }
}
```

**Commit**

```bash
git add .
git commit -m "feat(learning): implement category assembler for entity-resource conversions."
```

---

## Crear Course Assembler

```bash
ng g class learning/infrastructure/CourseAssembler --skip-tests
```

**`course-assembler.ts`**

```typescript
import {CourseResource, CoursesResponse} from './courses-response';
import {Course} from '../domain/model/course.entity';
import {BaseAssembler} from '../../shared/infrastructure/base-assembler';

export class CourseAssembler implements BaseAssembler<Course, CourseResource, CoursesResponse> {
  toEntitiesFromResponse(response: CoursesResponse): Course[] {
    return response.courses.map(resource => this.toEntityFromResource(resource as CourseResource));
  }

  toEntityFromResource(resource: CourseResource): Course {
    return new Course({ id: resource.id, title: resource.title, description: resource.description, categoryId: resource.categoryId });
  }

  toResourceFromEntity(entity: Course): CourseResource {
    return { id: entity.id, title: entity.title, description: entity.description, categoryId: entity.categoryId } as CourseResource;
  }
}
```

**Commit**

```bash
git add .
git commit -m "feat(learning): implement course assembler for entity-resource conversions."
```

---

## Crear CategoriesApi Endpoint

```bash
ng g class learning/infrastructure/CategoriesApiEndpoint --skip-tests
```

**`categories-api-endpoint.ts`**

```typescript
import {BaseApiEndpoint} from '../../shared/infrastructure/base-api-endpoint';
import {Category} from '../domain/model/category.entity';
import {CategoriesResponse, CategoryResource} from './categories-response';
import {CategoryAssembler} from './category-assembler';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environments/environment';

export class CategoriesApiEndpoint extends BaseApiEndpoint<Category, CategoryResource, CategoriesResponse, CategoryAssembler> {
  constructor(http: HttpClient) {
    super(http, `${environment.platformProviderApiBaseUrl}${environment.platformProviderCategoriesEndpointPath}`, new CategoryAssembler());
  }
}
```

**Commit**

```bash
git add .
git commit -m "feat(learning): add categories api endpoint for category management."
```

---

## Crear CoursesApi Endpoint

```bash
ng g class learning/infrastructure/CoursesApiEndpoint --skip-tests
```

**`courses-api-endpoint.ts`**

```typescript
import {BaseApiEndpoint} from '../../shared/infrastructure/base-api-endpoint';
import {Course} from '../domain/model/course.entity';
import {CourseResource, CoursesResponse} from './courses-response';
import {CourseAssembler} from './course-assembler';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environments/environment';

export class CoursesApiEndpoint extends BaseApiEndpoint<Course, CourseResource, CoursesResponse, CourseAssembler> {
  constructor(http: HttpClient) {
    super(http, `${environment.platformProviderApiBaseUrl}${environment.platformProviderCoursesEndpointPath}`, new CourseAssembler());
  }
}
```

**Commit**

```bash
git add .
git commit -m "feat(learning): add courses api endpoint for course management."
```

---

## Crear LearningApi

```bash
ng g class learning/infrastructure/LearningApi --skip-tests
```

**`learning-api.ts`**

```typescript
import {Injectable} from '@angular/core';
import {BaseApi} from '../../shared/infrastructure/base-api';
import {Course} from '../domain/model/course.entity';
import {Category} from '../domain/model/category.entity';
import {HttpClient} from '@angular/common/http';
import {CoursesApiEndpoint} from './courses-api-endpoint';
import {CategoriesApiEndpoint} from './categories-api-endpoint';
import {Observable} from 'rxjs';

@Injectable({providedIn: 'root'})
export class LearningApi extends BaseApi {
  private readonly coursesEndpoint: CoursesApiEndpoint;
  private readonly categoriesEndpoint: CategoriesApiEndpoint;

  constructor(http: HttpClient) {
    super();
    this.coursesEndpoint    = new CoursesApiEndpoint(http);
    this.categoriesEndpoint = new CategoriesApiEndpoint(http);
  }

  getCourses(): Observable<Course[]>         { return this.coursesEndpoint.getAll(); }
  getCourse(id: number): Observable<Course>  { return this.coursesEndpoint.getById(id); }
  createCourse(c: Course): Observable<Course>{ return this.coursesEndpoint.create(c); }
  updateCourse(c: Course): Observable<Course>{ return this.coursesEndpoint.update(c, c.id); }
  deleteCourse(id: number): Observable<void> { return this.coursesEndpoint.delete(id); }

  getCategories(): Observable<Category[]>          { return this.categoriesEndpoint.getAll(); }
  getCategory(id: number): Observable<Category>    { return this.categoriesEndpoint.getById(id); }
  createCategory(c: Category): Observable<Category>{ return this.categoriesEndpoint.create(c); }
  updateCategory(c: Category): Observable<Category>{ return this.categoriesEndpoint.update(c, c.id); }
  deleteCategory(id: number): Observable<void>     { return this.categoriesEndpoint.delete(id); }
}
```

**Commit**

```bash
git add .
git commit -m "feat(learning): add learning api service for courses and categories management."
```

---

## Crear LearningStore

```bash
ng g class learning/application/Learning --type=store --skip-tests
```

**`learning-store.ts`** *(ver archivo completo en el PDF original)*

```typescript
import {computed, Injectable, Signal, signal} from '@angular/core';
import {Course} from '../domain/model/course.entity';
import {Category} from '../domain/model/category.entity';
import {LearningApi} from '../infrastructure/learning-api';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {retry} from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LearningStore {
  readonly courseCount    = computed(() => this.courses().length);
  readonly categoryCount  = computed(() => this.categories().length);

  private readonly coursesSignal    = signal<Course[]>([]);
  private readonly categoriesSignal = signal<Category[]>([]);
  private readonly loadingSignal    = signal<boolean>(false);
  private readonly errorSignal      = signal<string | null>(null);

  readonly courses    = this.coursesSignal.asReadonly();
  readonly categories = this.categoriesSignal.asReadonly();
  readonly loading    = this.loadingSignal.asReadonly();
  readonly error      = this.errorSignal.asReadonly();

  constructor(private learningApi: LearningApi) {
    this.loadCategories();
    this.loadCourses();
  }

  getCategoryById(id: number): Signal<Category | undefined> {
    return computed(() => id ? this.categories().find(c => c.id === id) : undefined);
  }

  getCourseById(id: number): Signal<Course | undefined> {
    return computed(() => id ? this.courses().find(c => c.id === id) : undefined);
  }

  addCourse(course: Course): void {
    this.loadingSignal.set(true);
    this.learningApi.createCourse(course).pipe(retry(2)).subscribe({
      next: created => {
        created = this.assignCategoryToCourse(course);
        this.coursesSignal.update(courses => [...courses, created]);
        this.loadingSignal.set(false);
      },
      error: err => { this.errorSignal.set(this.formatError(err, 'Failed to create course')); this.loadingSignal.set(false); }
    });
  }

  updateCourse(updatedCourse: Course): void {
    this.loadingSignal.set(true);
    this.learningApi.updateCourse(updatedCourse).pipe(retry(2)).subscribe({
      next: course => {
        course = this.assignCategoryToCourse(course);
        this.coursesSignal.update(courses => courses.map(c => c.id === course.id ? course : c));
        this.loadingSignal.set(false);
      },
      error: err => { this.errorSignal.set(this.formatError(err, 'Failed to update course')); this.loadingSignal.set(false); }
    });
  }

  deleteCourse(id: number): void {
    this.loadingSignal.set(true);
    this.learningApi.deleteCourse(id).pipe(retry(2)).subscribe({
      next: () => { this.coursesSignal.update(courses => courses.filter(c => c.id !== id)); this.loadingSignal.set(false); },
      error: err => { this.errorSignal.set(this.formatError(err, 'Failed to delete course')); this.loadingSignal.set(false); }
    });
  }

  addCategory(category: Category): void {
    this.loadingSignal.set(true);
    this.learningApi.createCategory(category).pipe(retry(2)).subscribe({
      next: created => { this.categoriesSignal.update(cats => [...cats, created]); this.loadingSignal.set(false); },
      error: err => { this.errorSignal.set(this.formatError(err, 'Failed to create category')); this.loadingSignal.set(false); }
    });
  }

  updateCategory(updatedCategory: Category): void {
    this.loadingSignal.set(true);
    this.learningApi.updateCategory(updatedCategory).pipe(retry(2)).subscribe({
      next: category => {
        this.categoriesSignal.update(cats => cats.map(c => c.id === category.id ? category : c));
        this.loadingSignal.set(false);
      },
      error: err => { this.errorSignal.set(this.formatError(err, 'Failed to update category')); this.loadingSignal.set(false); }
    });
  }

  deleteCategory(id: number): void {
    this.loadingSignal.set(true);
    this.learningApi.deleteCategory(id).pipe(retry(2)).subscribe({
      next: () => { this.categoriesSignal.update(cats => cats.filter(c => c.id !== id)); this.loadingSignal.set(false); },
      error: err => { this.errorSignal.set(this.formatError(err, 'Failed to delete category')); this.loadingSignal.set(false); }
    });
  }

  private loadCourses(): void {
    this.loadingSignal.set(true);
    this.learningApi.getCourses().pipe(takeUntilDestroyed()).subscribe({
      next: courses => {
        this.coursesSignal.set(courses);
        this.loadingSignal.set(false);
        this.assignCategoriesToCourses();
      },
      error: err => { this.errorSignal.set(this.formatError(err, 'Failed to load courses')); this.loadingSignal.set(false); }
    });
  }

  private loadCategories(): void {
    this.loadingSignal.set(true);
    this.learningApi.getCategories().pipe(takeUntilDestroyed()).subscribe({
      next: categories => { this.categoriesSignal.set(categories); this.loadingSignal.set(false); },
      error: err => { this.errorSignal.set(this.formatError(err, 'Failed to load categories')); this.loadingSignal.set(false); }
    });
  }

  private assignCategoriesToCourses(): void {
    this.coursesSignal.update(courses => courses.map(course => this.assignCategoryToCourse(course)));
  }

  private assignCategoryToCourse(course: Course): Course {
    const categoryId = course.categoryId ?? 0;
    course.category = categoryId ? this.getCategoryById(categoryId)() ?? null : null;
    return course;
  }

  private formatError(error: any, fallback: string): string {
    if (error instanceof Error) {
      return error.message.includes('Resource not found') ? `${fallback}: Not found` : error.message;
    }
    return fallback;
  }
}
```

**Commit**

```bash
git add .
git commit -m "feat(learning): add learning store for state management."
```

---

## Crear Componente CategoryForm

```bash
ng g c learning/presentation/views/CategoryForm --skip-tests
```

**`category-form.ts`**

```typescript
import {Component, inject} from '@angular/core';
import {FormBuilder, FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {LearningStore} from '../../../application/learning.store';
import {Category} from '../../../domain/model/category.entity';
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {TranslatePipe} from '@ngx-translate/core';

@Component({
  selector: 'app-category-form',
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, TranslatePipe],
  templateUrl: './category-form.html',
  styleUrl: './category-form.css'
})
export class CategoryForm {
  private fb    = inject(FormBuilder);
  private route  = inject(ActivatedRoute);
  private router = inject(Router);
  private store  = inject(LearningStore);

  form = this.fb.group({
    name: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] })
  });
  isEdit     = false;
  categoryId: number | null = null;

  constructor() {
    this.route.params.subscribe(params => {
      this.categoryId = params['id'] ? +params['id'] : null;
      this.isEdit     = !!this.categoryId;
      if (this.isEdit && this.categoryId) {
        const category = this.store.getCategoryById(this.categoryId)();
        if (category) { this.form.patchValue({ name: category.name }); }
      }
    });
  }

  submit() {
    if (this.form.invalid) return;
    const category = new Category({ id: this.categoryId ?? 0, name: this.form.value.name! });
    this.isEdit ? this.store.updateCategory(category) : this.store.addCategory(category);
    this.router.navigate(['learning/categories']).then();
  }
}
```

**`category-form.html`**

```html
<h1 class="title">{{ (isEdit ? 'category.edit-title' : 'category.new-title') | translate }}</h1>
<form [formGroup]="form" (ngSubmit)="submit()">
  <mat-form-field>
    <mat-label>{{ 'category.name' | translate }}</mat-label>
    <input matInput formControlName="name" required>
    @if (form.get('name')!.touched && form.get('name')!.hasError('required')) {
      <mat-error>{{ 'category.error.name-required' | translate }}</mat-error>
    }
  </mat-form-field>
  <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">
    {{ (isEdit ? 'category.update' : 'category.create') | translate }}
  </button>
</form>
```

**`category-form.css`**

```css
.title { margin: 16px; }
form { display: flex; flex-direction: column; gap: 16px; max-width: 600px; margin: 16px; }
```

**Commit**

```bash
git add .
git commit -m "feat(learning): add category form component for creating and editing categories."
```

---

## Crear Componente CategoryList

```bash
ng g c learning/presentation/views/CategoryList --skip-tests
```

**`category-list.html`**

```html
<h1 class="title">{{ 'categories.list-title' | translate }}</h1>
@if (store.loading()) { <mat-spinner diameter="40"></mat-spinner> }
@if (store.error()) { <mat-error>{{ store.error() }}</mat-error> }

<table mat-table [dataSource]="dataSource()" class="mat-elevation-z8"
       matSort matSortActive="id" matSortDirection="asc" matSortDisableClear>
  <ng-container matColumnDef="id">
    <th mat-header-cell *matHeaderCellDef mat-sort-header>{{ 'categories.id' | translate }}</th>
    <td mat-cell *matCellDef="let category">{{ category.id }}</td>
  </ng-container>
  <ng-container matColumnDef="name">
    <th mat-header-cell *matHeaderCellDef mat-sort-header>{{ 'categories.name' | translate }}</th>
    <td mat-cell *matCellDef="let category">{{ category.name }}</td>
  </ng-container>
  <ng-container matColumnDef="actions">
    <th mat-header-cell *matHeaderCellDef>{{ 'categories.actions' | translate }}</th>
    <td mat-cell *matCellDef="let category">
      <button mat-icon-button (click)="editCategory(category.id)"><mat-icon>edit</mat-icon></button>
      <button mat-icon-button (click)="deleteCategory(category.id)"><mat-icon>delete</mat-icon></button>
    </td>
  </ng-container>
  <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
  <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
</table>
<mat-paginator [pageSizeOptions]="[5, 10, 20]" showFirstLastButtons></mat-paginator>
<button mat-raised-button color="primary" (click)="navigateToNew()">{{ 'categories.new' | translate }}</button>
```

**Commit**

```bash
git add .
git commit -m "feat(learning): add category list component for displaying and managing categories."
```

---

## Crear Componente CourseForm

```bash
ng g c learning/presentation/views/CourseForm --skip-tests
```

**`course-form.html`**

```html
<h1 class="title">{{ (isEdit ? 'course.edit-title' : 'course.new-title') | translate }}</h1>
<form [formGroup]="form" (ngSubmit)="submit()">
  <mat-form-field>
    <mat-label>{{ 'course.title' | translate }}</mat-label>
    <input matInput formControlName="title" required>
    @if (form.get('title')?.touched && form.get('title')!.hasError('required')) {
      <mat-error>{{ 'course.error.title-required' | translate }}</mat-error>
    }
  </mat-form-field>
  <mat-form-field>
    <mat-label>{{ 'course.description' | translate }}</mat-label>
    <input matInput formControlName="description" required>
    @if (form.get('description')?.touched && form.get('description')!.hasError('required')) {
      <mat-error>{{ 'course.error.description-required' | translate }}</mat-error>
    }
  </mat-form-field>
  <mat-form-field>
    <mat-label>{{ 'course.category' | translate }}</mat-label>
    <mat-select formControlName="categoryId">
      <mat-option [value]="null">None</mat-option>
      @for (category of categories(); track category.id) {
        <mat-option [value]="category.id">{{ category.name }}</mat-option>
      }
    </mat-select>
  </mat-form-field>
  <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">
    {{ (isEdit ? 'course.update' : 'course.create') | translate }}
  </button>
</form>
```

**Commit**

```bash
git add .
git commit -m "feat(learning): add course form component for creating and editing courses."
```

---

## Crear Componente CourseList

```bash
ng g c learning/presentation/views/CourseList --skip-tests
```

**`course-list.html`**

```html
<h1 class="title">{{ 'courses.list-title' | translate }}</h1>
@if (store.loading()) { <mat-spinner diameter="40"></mat-spinner> }
@if (store.error()) { <mat-error>{{ store.error() }}</mat-error> }

<table mat-table [dataSource]="dataSource()" class="mat-elevation-z8"
       matSort matSortActive="id" matSortDirection="asc" matSortDisableClear>
  <ng-container matColumnDef="id">
    <th mat-header-cell *matHeaderCellDef mat-sort-header>{{ 'courses.id' | translate }}</th>
    <td mat-cell *matCellDef="let course">{{ course.id }}</td>
  </ng-container>
  <ng-container matColumnDef="title">
    <th mat-header-cell *matHeaderCellDef mat-sort-header>{{ 'courses.title' | translate }}</th>
    <td mat-cell *matCellDef="let course">{{ course.title }}</td>
  </ng-container>
  <ng-container matColumnDef="description">
    <th mat-header-cell *matHeaderCellDef mat-sort-header>{{ 'courses.description' | translate }}</th>
    <td mat-cell *matCellDef="let course">{{ course.description }}</td>
  </ng-container>
  <ng-container matColumnDef="category">
    <th mat-header-cell *matHeaderCellDef mat-sort-header>{{ 'courses.category' | translate }}</th>
    <td mat-cell *matCellDef="let course">{{ course.category?.name ?? 'None' }}</td>
  </ng-container>
  <ng-container matColumnDef="actions">
    <th mat-header-cell *matHeaderCellDef>{{ 'courses.actions' | translate }}</th>
    <td mat-cell *matCellDef="let course">
      <button mat-icon-button (click)="editCourse(course.id)"><mat-icon>edit</mat-icon></button>
      <button mat-icon-button (click)="deleteCourse(course.id)"><mat-icon>delete</mat-icon></button>
    </td>
  </ng-container>
  <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
  <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
</table>
<mat-paginator [pageSizeOptions]="[5, 10, 20]" showFirstLastButtons></mat-paginator>
<button mat-raised-button color="primary" (click)="navigateToNew()">{{ 'courses.new' | translate }}</button>
```

**Commit**

```bash
git add .
git commit -m "feat(learning): add course list component for displaying and managing courses."
```

---

## Crear learning.routes.ts

Crear `src/app/learning/presentation/learning.routes.ts`:

```typescript
import {Routes} from '@angular/router';

const courseList   = () => import('./views/course-list/course-list').then(m => m.CourseList);
const courseForm   = () => import('./views/course-form/course-form').then(m => m.CourseForm);
const categoryList = () => import('./views/category-list/category-list').then(m => m.CategoryList);
const categoryForm = () => import('./views/category-form/category-form').then(m => m.CategoryForm);

export const learningRoutes: Routes = [
  { path: 'courses',                loadComponent: courseList },
  { path: 'courses/new',            loadComponent: courseForm },
  { path: 'courses/:id/edit',       loadComponent: courseForm },
  { path: 'categories',             loadComponent: categoryList },
  { path: 'categories/new',         loadComponent: categoryForm },
  { path: 'categories/:id/edit',    loadComponent: categoryForm },
];
```

Actualizar `app.routes.ts` para habilitar las rutas de learning (ver sección [Actualizar app.routes.ts](#actualizar-approutests)).

**Commit**

```bash
git add .
git commit -m "feat(learning): add route definitions for courses and categories."
```

```bash
npm start
```

---

## MockAPI

Desplegar el servidor mock como una **Web App en Microsoft Azure**:

1. Crear una nueva Web App en el portal de Azure con la siguiente configuración:
   - **Subscription:** Azure for Students
   - **Resource Group:** `learning-center-mockapi_group`
   - **Name:** `learning-center-mockapi`
   - **Publish:** Code
   - **Runtime stack:** Node 24 LTS
   - **Operating System:** Linux
   - **Region:** Central US
   - **Pricing Plan:** Basic B1

2. En la pestaña **Deployment**, habilitar **Continuous deployment** y conectar con tu cuenta de GitHub seleccionando la organización, repositorio y rama `main`.

3. En GitHub: ir a **Settings → Applications** del perfil personal y confirmar los permisos para **Azure App Service Creates**.

4. Otorgar permisos de acceso a la organización en GitHub.

5. En la Web App de Azure, ir a **Settings → Configuration → General settings** y habilitar **SCM Basic Auth Publishing Credentials**.

6. En la vista **Overview** de la Web App, hacer clic en **Download publish profile**.

7. En el repositorio de GitHub, crear un nuevo secreto de repositorio:
   - **Nombre:** `AZURE_WEBAPP_PUBLISH_PROFILE`
   - **Valor:** contenido del archivo `.PublishSettings` descargado.

8. Reemplazar `environment.ts` con la nueva URL de Azure y hacer commit:

```bash
git add .
git commit -m "feat(environments): update api base url in production."
```

---

## Deployment

**Generar build de producción:**

```bash
ng build --configuration=production
```

**Instalar lite-server:**

```bash
npm install -g lite-server
```

**Servir el build de producción localmente:**

```bash
lite-server --baseDir="dist/learning-center/browser"
```

**Crear `src/routes.json`:**

```json
{
  "routes": [
    {
      "route": "/*",
      "serve": "/index.html",
      "statusCode": 200
    }
  ]
}
```

**Actualizar `angular.json`** — agregar `src/routes.json` en la sección `assets`:

```json
"assets": [
  {
    "glob": "**/*",
    "input": "public"
  },
  "src/routes.json"
],
```

**Commit:**

```bash
git add .
git commit -m "chore: configure rewrite rule for SPA."
```

**Generar build final de producción:**

```bash
ng build --configuration=production
```

**Crear Static Web App en Azure:**

- Output location: `dist/learning-center/browser`

---

## Descripción del Repositorio

LearningCenter es una aplicación Angular modular basada en Domain-Driven Design (DDD) para gestionar recursos de aprendizaje, como cursos y categorías. Está diseñada siguiendo las mejores prácticas en arquitectura, mantenibilidad y escalabilidad.
