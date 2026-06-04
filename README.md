# Steam Games - Proyecto Minería de Datos (Full Stack)

Este es un proyecto completo de minería de datos e ingeniería de software para analizar, procesar y modelar el dataset de Steam Games. El sistema implementa una arquitectura MVC, un Data Warehouse en DuckDB con esquema en estrella, modelos de Machine Learning (XGBoost) para clasificación y regresión, una API REST con FastAPI, y un Frontend interactivo en React.

---

## 🛠️ Requisitos Previos

1. **Python 3.10+** instalado en tu sistema.
2. **Node.js 18+** y npm.
3. Consola de comandos (se recomienda **PowerShell** en Windows).

---

## 🚀 Guía de Inicio Rápido

### 1. Activar el Entorno Virtual (Python)

Para ejecutar el backend o los notebooks, debes activar el entorno virtual (`.venv`) que ya está configurado en la raíz del proyecto.

**En Windows (PowerShell):**
```powershell
# Desde la raíz del proyecto
.\.venv\Scripts\Activate.ps1
```
*(Nota: Si PowerShell te da un error de políticas de ejecución, puedes abrir PowerShell como Administrador y ejecutar `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process` o usar `Set-ExecutionPolicy Unrestricted -Scope Process` en la pestaña actual).*

**En Windows (Símbolo del Sistema / CMD):**
```cmd
# Desde la raíz del proyecto
.\.venv\Scripts\activate.bat
```

Una vez activado, verás `(.venv)` al inicio de tu línea de comandos.

---

### 2. Levantar el Backend (FastAPI)

Con el entorno virtual activado:

```bash
# Cambiar al directorio del backend
cd backend

# Ejecutar el servidor de desarrollo
uvicorn main:app --reload
```

El backend estará disponible en: [http://127.0.0.1:8000](http://127.0.0.1:8000)
Puedes ver la documentación interactiva en: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

---

### 3. Levantar el Frontend (React + Vite)

Abre **otra terminal** (no es necesario activar el entorno virtual aquí):

```bash
# Cambiar al directorio del frontend
cd frontend

# Instalar dependencias (solo la primera vez)
npm install

# Iniciar el servidor de desarrollo
npm run dev
```

El frontend estará disponible en: [http://localhost:5173](http://localhost:5173)

---

## 📂 Estructura del Proyecto

```text
├── .venv/                         # Entorno virtual de Python
├── backend/                       # Servidor API REST (FastAPI)
│   ├── controllers/               # Controladores de la API (MVC)
│   ├── services/                  # Lógica de negocio y modelos ML
│   ├── schemas/                   # Modelos de validación de datos
│   ├── models/                    # Modelos entrenados (.pkl)
│   └── main.py                    # Punto de entrada de la aplicación
├── frontend/                      # Cliente web (React + Vite)
│   ├── src/
│   │   ├── components/            # Componentes visuales
│   │   ├── views/                 # Páginas de la aplicación (Dashboard, Predicción)
│   │   └── api.js                 # Cliente HTTP para conectar con la API
│   └── package.json
├── notebooks/                     # Procesamiento ETL y Modelado ML
│   ├── 01_Preprocessing_and_Warehouse.ipynb   # ETL -> DuckDB
│   └── 02_EDA_and_Modeling.ipynb              # EDA y entrenamiento de XGBoost
└── steam_warehouse.db             # Base de datos DuckDB (DWH)
```

---

## 📊 Modelos de Machine Learning

El proyecto cuenta con dos modelos entrenados con XGBoost:
1. **Regresión:** Predice la cantidad de dueños (`owners`) utilizando una transformación logarítmica para manejar el sesgo de los datos.
2. **Clasificación:** Predice si un juego será "Exitoso" o "No Exitoso" en base a la proporción de reseñas positivas (excluyendo datos que puedan generar fuga de información).
# Proyecto_Full_Stack_Mineria_de_datos
