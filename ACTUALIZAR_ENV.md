# ⚠️ IMPORTANTE: Actualizar Variables de Entorno

Necesitas crear o actualizar tu archivo `.env.local` con el siguiente contenido:

```env
VITE_API_KEY=''
VITE_API_URL=https://api.openweathermap.org/data/2.5/weather
```

## Pasos:

1. **Crea el archivo** `.env.local` en la raíz del proyecto (si no existe)
2. **Copia y pega** el contenido de arriba
3. **Reinicia el servidor** de desarrollo:
   - Presiona `Ctrl+C` para detener el servidor
   - Ejecuta `npm run dev` nuevamente

## ¿Por qué?

- Cambié la API de **Agromonitoring** a **OpenWeatherMap** 
- La nueva URL es: `https://api.openweathermap.org/data/2.5/weather`
- Esta API es más simple y directa para buscar clima por ciudad

Una vez actualizado el `.env.local` y reiniciado el servidor, la aplicación debería funcionar perfectamente! 🌤️

