# Proyecto PetCare

---

## Integrantes
* Saray López González
* Andres Felipe Fernandez Alvarez

---

## Guía de Ejecución
primero descargar los modulos necesarios dentro de la parte del front ingresando a esta carpeta y ejecutando npm install 
El despliegue del proyecto requiere el uso de dos terminales independientes:

1.  **Terminal 1 **
    * Acceder al directorio del frontend: `cd ProyectoMovil`
    * Iniciar el servidor de empaquetado:
      ```
      npx react-native start
      ```
2.  **Terminal 2 (Ejecución):**
    * Acceder al directorio correspondiente y lanzar la aplicación en el dispositivo o emulador:
      ```
      npx react-native run-android  
      ```

---

## Estructura del Sistema

### Arquitectura de Backend (Parte Lógica)
Se ha implementado un servidor utilizando el framework **Express**. Esta estructura está diseñada para integrarse con bases de datos **SQL Server**

### Arquitectura de Frontend (Parte Visual)
El directorio de la aplicación móvil se organiza bajo los siguientes módulos:

* **data:** Almacena objetos y listas de datos estáticos que simulan las respuestas de una API.
* **navigation:** Contiene la configuración de enrutamiento del sistema, definiendo el flujo de navegación entre los diferentes componentes.
* **screens:** Contiene las vistas funcionales de la aplicación que interactúan directamente con el usuario.
* **services:** Centraliza el uso de la librería **Axios** mediante una instancia global y evita el uso de el metodo fecth.
* **styles:** se gguardan los archivos utilizados para mantener la parte visual en todo el proyecto.

---

## Prompts de Desarrollo

Para la asistencia en la construcción del software se utilizaron los siguientes criterios:

1.  **Desarrollo Frontend:** "Actúa como un desarrollador frontend y, considerando la estructura del proyecto y los componentes "screen ya diseñados", desarrolla la parte visual del sistema."
2.  **Depuración:** "Identifica y resuelve el error presente en la aplicación según la captura de pantalla proporcionada."
3.  **Configuración de Navegación:** "Completa el archivo AppNavigator integrando todos los screens de la aplicación de manera funcional."
