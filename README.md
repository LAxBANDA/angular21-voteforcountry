# Frontend

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.1.

## Node versión

```bash
20.19.3
```

## Instalación

```bash
npm install
```

## Iniciar

```bash
npm start
```
Ingresar a http://localhost:4200/


## Decisiones
- Arquitectura para demostrar manejo y separacion de responsabilidades
- Aislar UI de lógica
- No utilicé librería de estilos, ya ahorra tiempo para proyectos pequeños hacerlo directamente en css
- Si bien tiene una arquitectura escalable, no me dio tiempo para anidar componentes en country-component, por lo que podrás ver que  está todo el html directo y algunas repeticiones, cuando podrían ser fácilmente escalables creando otros componentes para reutilizar, sin embargo creo que para este proyecto pequeño está bien
- Los estilos pueden estar un tanto entremezclados por la misma razón, pero existe una buena base para avanzar
- Falto el buscador por región, subregion, etc, solo funciona para country, cuando ya había realizado la lógica de dato me percaté que había que habilitar la opcion de bucar por otros campos
