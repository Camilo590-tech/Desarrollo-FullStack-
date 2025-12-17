Proyecto de Productos
Este proyecto es una aplicación Full Stack desarrollada con:
•	Backend: Spring Boot + JPA + MySQL
•	Frontend: React (Create React App)
•	Comunicación: API REST usando Axios
Permite gestionar un inventario de productos, realizar operaciones CRUD y consumir APIs externas.

Funcionalidades
 Backend (Spring Boot)
•	CRUD de productos (crear, listar, actualizar, eliminar)
•	Conexión a base de datos MySQL
•	Cálculo del valor total del inventario
•	Obtención del producto con mayor valor de inventario
•	Función que devuelve combinaciones de productos según un valor máximo ingresado
Frontend (React)
•	Listado de productos con ordenamiento en frontend
•	Crear, editar y eliminar productos
•	Visualización del valor total del inventario
•	Visualización del producto con mayor valor de inventario
•	Búsqueda de combinaciones de productos por valor
•	Modal con datos curiosos sobre gatos (API MeowFacts)
•	Footer con el dato inútil del día (API Useless Facts)

Modelo de Datos
Producto
•	id (entero)
•	nombre (texto)
•	descripción (texto)
•	precio (decimal)
•	cantidad en stock (entero)

Cómo ejecutar el proyecto
Backend (Spring Boot)
1. Accede a la carpeta `sql/`
2. Ejecuta los scripts en orden:

bash
mysql -u usuario -p < sql/create_database.sql
mysql -u usuario -p < sql/create_tables.sql
mysql -u usuario -p < sql/insert_data.sql

2.	Configurar el archivo application.properties:
spring.datasource.url=jdbc:mysql://localhost:3306/crud_app
spring.datasource.username=TU_USUARIO
spring.datasource.password=TU_PASSWORD
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

3.	Ejecutar el proyecto desde el IDE o con:
mvn spring-boot:run
El backend se ejecuta en:
http://localhost:8001

Frontend (React)
1.	Entrar a la carpeta del frontend:
cd frontend
2.	Instalar dependencias:
npm install
3.	Ejecutar la aplicación:
npm start
La aplicación se ejecuta en:
http://localhost:3000

APIs Externas Utilizadas
•	MeowFacts (datos sobre gatos)
https://github.com/wh-iterabb-it/meowfacts
•	Useless Facts (dato inútil del día)
https://uselessfacts.jsph.pl/

Tecnologías Utilizadas
•	Java 17
•	Spring Boot
•	Spring Data JPA
•	MySQL
•	React
•	Axios
•	HTML / CSS / JavaScript

