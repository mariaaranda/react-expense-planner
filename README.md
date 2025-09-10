# 💰 Aplicación para controlar gastos 
Proyecto creado con **Vite + React + TypeScript + Tailwind CSS**.  

La aplicación permite definir un presupuesto inicial y, mediante un formulario  se puede ir añadiendo gastos organizados por categorías (comida, casa, salud, ocio...) y con fecha en la que queremos registrar el gasto.
Además, se pueden filtrar los gastos por categorías y se puede visualizar el progreso del gasto con respecto al presupuesto mediante un progressbar. Cada gasto se puede eliminar o editar mediante la acción de swiper. Toda la información se recupera al cargar la aplicación, en el caso de que la haya, de no ser así, la aplicación se cargará por el componente en donde fijamos el presupuesto inicial.

---

## 🚀 Demo  
👉 [Pruébame aquí](https://aranda-react-control-de-gastos.netlify.app/)  

---

## 🖼️ Vista previa 

![Captura del proyecto](./screenshot.png)  

---

## 🛠️ Tecnologías

- **Frontend**: [React 19](https://reactjs.org/) + TypeScript  
- **Estilos**: [TailwindCSS 4](https://tailwindcss.com/)  
- **Dependencias**: 
  - [UUID 4](https://www.npmjs.com/package/uuid)  
  - [Circle Progressbar](https://www.npmjs.com/package/react-circular-progressbar)  
  - [Calendar](https://www.npmjs.com/package/react-calendar)
  - [Date-Picker](https://www.npmjs.com/package/react-date-picker)  
  - [Swiper](https://www.npmjs.com/package/react-swipeable-list)
  - [Iconos](https://www.npmjs.com/package/@heroicons/react  )
- **Librerías**: [Modal con el Form: HadlessUI](https://headlessui.com/)  
- **Estado**: Hooks (`useReducer`, `useContext`, `useMemo`, `useEffect`)  
- **Gestión de Datos entre Componentes**: ContextAPI
- **Build Tool**: [Vite](https://vitejs.dev/)  

---

## ✨ Funcionalidades Clave

- **Definir presupuesto**: establece una cantidad inicial de presupuesto.
- **CRUD para gestión de gastos**: añade, edita y elimina gastos (mediante swiper), cada uno con su categoría y fecha.
- **Control visual**: barra de progreso circular para ver cuánto del presupuesto se ha consumido.
- **Filtros por categoría**: visualiza solo los gastos de una categoría específica.
- **Formato automático de fechas y moneda**: Helpers con `Intl.DateTimeFormat` e `Intl.NumberFormat`.
- **Gestión de Estado**: creación del custom Hook `budgetReducer` para gestionar todos los estados.
- **Gestión de datos entre componentes**: creación de un contextAPI y un custom hook `BudgetContext` para conectar la información entre componentes.
-- **Persistencia de Datos**: almacenamiento de datos en Local Storage.
-- **Responsive**: estilos adaptados a formatos móviles con Tailwind CSS.

---

## ⚙️ Instalación
Si quieres probar o modificar el proyecto en tu propio ordenador, sigue estos pasos:

1.  **Clona el repositorio**
    ```bash
    git clone (https://github.com/mariaaranda/react-expense-planner.git)
    cd react-expense-planner
    ```

2.  **Instala las dependencias**
    ```bash
    npm install
    ```

3.  **Inicia el servidor de desarrollo**
    ```bash
    npm run dev
    ```