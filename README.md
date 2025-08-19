# Sintomas App

Aplicación creada con **React + Vite + Tailwind** para registrar síntomas básicos de un paciente.

## 🚀 Tecnologías usadas:
- React (Vite)
- Tailwind CSS
- Hooks de React (useState)

## ⚙️ Instalación:
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/sintomas-app.git
   cd sintomas-app

2. Instalar dependencias:
    npm install

3. Ejecutar en modo desarrollo:
    npm run dev

## 📌 Arquitectura:
1. SymptomForm: Componente de formulario con validaciones.
2. SymptomList: Muestra los síntomas registrados.
3. App: Contenedor principal que integra los componentes.

## Validaciones:
1. Campos obligatorios: síntoma y nivel de dolor.
2. Nivel de dolor debe estar entre 1 y 10.