# Clima App - Instrucciones de Instalación y Uso

## 📋 Pasos de Instalación

### Paso 1: Instalar Dependencias
Abre la terminal en la carpeta del proyecto y ejecuta:
```bash
npm install
```

### Paso 2: Configurar Variables de Entorno
El archivo `.env.local` ya está creado con tu API key. Si necesitas modificarlo, el formato es:
```
VITE_API_KEY=438bb6e763a1efc0d729770ca5186754
VITE_API_URL=http://api.agromonitoring.com/agro/1.0/weather
```

### Paso 3: Iniciar el Servidor de Desarrollo
```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

## 🎯 Cómo Usar la Aplicación

1. **Ingresar Ciudad**: Escribe el nombre de la ciudad (ej: Madrid, London, New York)
2. **Ingresar País**: Escribe el código ISO del país de 2 letras (ej: ES, GB, US)
3. **Buscar**: Haz clic en "Buscar Clima"
4. **Ver Resultados**: La información del clima se mostrará debajo del formulario

## 🌟 Características

- ✅ Interfaz en modo oscuro (dark mode)
- ✅ Diseño moderno con Tailwind CSS
- ✅ Búsqueda por ciudad y país
- ✅ Variables de entorno seguras (.env.local)
- ✅ Muestra temperatura, humedad, presión, viento y nubosidad
- ✅ Animaciones suaves
- ✅ Iconos del clima
- ✅ Responsive design

## 📁 Estructura del Proyecto

```
clima-app/
├── src/
│   ├── components/
│   │   ├── WeatherForm.jsx       # Formulario de búsqueda
│   │   └── WeatherDisplay.jsx    # Mostrar información del clima
│   ├── services/
│   │   └── weatherService.js     # Lógica de la API
│   ├── styles/
│   │   ├── WeatherForm.css       # Estilos del formulario
│   │   └── WeatherDisplay.css    # Estilos del display
│   ├── App.jsx                   # Componente principal
│   ├── App.css                   # Estilos globales de la app
│   ├── main.jsx                  # Punto de entrada
│   └── index.css                 # Tailwind y estilos base
├── index.html                    # HTML principal
├── .env.local                    # Variables de entorno (no se sube a Git)
├── .env.example                  # Ejemplo de variables de entorno
├── package.json                  # Dependencias
├── tailwind.config.js            # Configuración de Tailwind
├── postcss.config.js             # Configuración de PostCSS
└── vite.config.js                # Configuración de Vite
```

## 🔧 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Compila la aplicación para producción
- `npm run preview` - Previsualiza la versión de producción

## 📝 Notas Importantes

- El archivo `.env.local` está incluido en `.gitignore` para proteger tu API key
- La aplicación usa el API de OpenWeatherMap para geocodificación (obtener coordenadas)
- Los códigos de país deben ser ISO 3166-1 alpha-2 (2 letras)
- Las temperaturas se muestran en Celsius

## 🐛 Solución de Problemas

Si tienes problemas:
1. Verifica que Node.js esté instalado (`node --version`)
2. Asegúrate de que todas las dependencias estén instaladas (`npm install`)
3. Verifica que el archivo `.env.local` exista y contenga las variables correctas
4. Limpia el caché: `rm -rf node_modules package-lock.json && npm install`

¡Disfruta tu aplicación del clima! 🌤️

