# Reserva · Autopréstamos

Gestor personal, visual y sencillo para controlar **una reserva de dinero en Trade Republic** y los **autopréstamos** que te haces desde ella y devuelves poco a poco en cuotas.

Es una pequeña aplicación web instalable (PWA) que funciona en el móvil y en el ordenador, **sin conexión**, sin servidor, sin cuentas y sin dependencias que instalar. Incluye, de forma **opcional**, una sección de **Perfil y Objetivos** y un **Asesor financiero IA** en formato chat (Google Gemini, con tu propia clave).

> **Esta aplicación no se conecta a ningún banco ni mueve dinero.** No usa la API de Trade Republic, no hace transferencias y no accede a ninguna cuenta. Solo lleva tu contabilidad personal: tú haces las devoluciones de verdad fuera de la app y después las anotas aquí.

## Qué te dice de un vistazo

- **Reserva total**: lo que tienes en total en la reserva.
- **Disponible**: reserva total − capital autoprestado pendiente.
- **Autoprestado**: lo que todavía te falta por devolver a la reserva.
- **Cuota mensual**: suma de la próxima cuota de cada autopréstamo activo.
- **Sin deuda en**: mes de la última cuota prevista.
- Un gráfico de anillo con el porcentaje disponible y el autoprestado.

Siempre se cumple: **reserva total = disponible + capital autoprestado**. La pantalla principal lo muestra como una línea de comprobación.

## Cómo se usa

1. Pulsa **Editar** en «Reserva total» e indica cuánto tienes reservado (por ejemplo `5.000`).
2. Pulsa **Nuevo autopréstamo** y rellena concepto, importe, número de cuotas y fecha de la primera cuota. Verás una vista previa de la cuota antes de guardar.
3. Cuando devuelvas de verdad una cuota a Trade Republic, abre la app y pulsa **Registrar cuota** en esa tarjeta. Confirma y listo: la cuota se anota, el capital pendiente baja y el dinero disponible sube.
4. Al registrar la última cuota, el autopréstamo pasa al **Historial** como «Completado».

**Registrar cuota solo anota que ya has devuelto el dinero. No hace ningún pago.**

### Otras acciones

- **Editar** un autopréstamo: concepto y fecha siempre; importe y número de cuotas solo mientras no haya cuotas registradas.
- **Deshacer última cuota**: por si te equivocas al registrar. Está en la tarjeta (y en el historial, para reabrir uno completado).
- **Eliminar**: pide confirmación. Si el autopréstamo tenía capital pendiente, ese importe deja de contar como autoprestado y vuelve a estar disponible.
- **Cambiar la reserva**: no permite fijar una reserva inferior al capital autoprestado.
- **Tema claro/oscuro**: botón de la luna/sol arriba a la derecha; se recuerda tu elección (y por defecto sigue la del sistema).

## Perfil y Objetivos

Pestaña **Perfil**: ingresos mensuales, gastos fijos, capacidad de ahorro, colchón mínimo que quieres mantener en Trade Republic, objetivos a corto y medio plazo y notas. Se guarda solo en el dispositivo (autoguardado) y es opcional.

- Si un autopréstamo te dejaría por debajo de tu colchón mínimo, el formulario muestra un **aviso** (no bloquea nada).
- El perfil entra en la copia de seguridad, y la reserva y los préstamos siguen funcionando igual si lo dejas vacío.

## Asesor financiero IA (opcional)

Pestaña **Asesor**: un chat con un asesor cercano y prudente que conoce tu situación (reserva total, disponible, préstamos activos con sus cuotas pendientes y tu perfil) y te da sugerencias concretas. **Es orientación general, no asesoramiento financiero profesional**; la app no mueve dinero y las decisiones son tuyas.

1. Consigue una clave gratuita en [Google AI Studio](https://aistudio.google.com/apikey).
2. En el chat, pulsa el botón de ajustes (deslizadores) y pégala. Puedes comprobar la conexión: esa prueba **no envía datos personales**.
3. Acepta el aviso de privacidad la primera vez que envíes un mensaje.

Cosas que debes saber:

- **La clave solo se guarda en el `localStorage` de tu navegador.** No está en el código, no va en la URL, no entra en las copias de seguridad ni se envía a ningún sitio salvo a Google en la cabecera de cada petición. «Quitar clave» la borra.
- **Cuando escribes al asesor, tu mensaje y el contexto (cifras de reserva, préstamos y perfil) se envían a Google.** Con la capa gratuita de la API de Gemini, Google puede usar el contenido enviado para mejorar sus productos y personas pueden revisarlo. Si no quieres eso, no uses el asesor: el resto de la app no envía nada. El botón «Ver contexto» muestra exactamente qué se envía.
- Sin pulsar «enviar», la app no hace ninguna petición a Google (ni al abrirla ni al cambiar de pestaña).
- El modelo por defecto es `gemini-2.5-flash` y se puede cambiar en los ajustes. Google limita ese modelo en claves nuevas; si te da error 404, escribe otro modelo vigente de la [lista de Google](https://ai.google.dev/gemini-api/docs/models).
- El historial del chat se guarda en el dispositivo y se borra con el botón de la papelera. No se exporta.
- Las respuestas se muestran como texto: no se ejecuta ningún HTML ni script que venga en ellas.

## Cálculos

- Todo el dinero se calcula en **céntimos enteros**, así que no hay errores de decimales de JavaScript.
- Las cuotas son iguales (redondeadas hacia abajo al céntimo) y **la última absorbe la diferencia**. Ejemplo: 1.000 € en 3 cuotas → 333,33 € + 333,33 € + 333,34 € = 1.000,00 € exactos. Nunca queda una deuda residual de céntimos.
- Fechas de cuotas: la cuota 1 corresponde a la **fecha de la primera cuota** que indicas y las siguientes, una por mes (si el día no existe en un mes, se usa el último día de ese mes). La fecha de fin es la de la última cuota.
- Reglas que la app nunca permite romper: capital autoprestado mayor que la reserva, dinero disponible negativo, capital pendiente negativo o más cuotas pagadas que totales.
- Límites: importes hasta 10.000.000,00 €, de 1 a 120 cuotas y 500 registros.

## Copia de seguridad y restauración

Tus datos se guardan automáticamente en el dispositivo (`localStorage`) y permanecen aunque cierres la app o apagues el móvil.

Pero **solo existen en ese dispositivo**. Si borras los datos de la app o del navegador, la desinstalas, o una "limpieza" del sistema los elimina, se pierden. Por eso conviene exportar una copia de vez en cuando:

- **Exportar datos** (botón de la base de datos, arriba a la derecha) descarga `reserva-trade-republic-backup-AAAA-MM-DD.json`. Un punto ámbar en ese botón te avisa si hace más de 30 días de la última copia.
- **Importar datos** lee un archivo exportado antes. Se **valida por completo** antes de tocar nada: si el archivo no es válido o es incoherente (por ejemplo, deuda mayor que la reserva), no se cambia ningún dato. Si es válido, te pide confirmación antes de reemplazar los datos actuales.

Para pasar tus datos a otro móvil: exporta en el antiguo, envíate el archivo, instala la app en el nuevo e impórtalo. Exportar e importar funcionan sin conexión.

Los importes del JSON están en céntimos (`reserveCents`, `amountCents`). La copia incluye también tu **perfil** (si lo has rellenado); **no incluye la clave de la IA ni el historial del chat**. Importar una copia antigua sin perfil no borra el perfil actual.

## Instalar en Android (PWA, sin conexión)

La app es una **PWA**: se instala como una aplicación independiente, con su icono, y después **no necesita Internet, ni GitHub, ni ninguna dirección web**.

**Una sola vez** hace falta abrir la app desde una dirección `https://` para que el navegador pueda guardarla en el teléfono (los navegadores no permiten instalar una app desde un archivo local). Con GitHub Pages es lo más sencillo:

1. En este repositorio, **Settings → Pages → Deploy from a branch → `main` / `(root)`** y guarda.
2. Con conexión, abre en **Chrome** del móvil `https://<tu-usuario>.github.io/reserva-trade-republic/` y espera unos segundos a que cargue entera.
3. Menú **⋮ → Instalar aplicación** (o *Añadir a la pantalla de inicio → Instalar*).
4. Abre la app desde su **icono**. Ya es independiente del navegador.
5. Comprueba que funciona sin conexión: activa el **modo avión**, cierra la app del todo y vuelve a abrirla desde el icono.

Después de instalarla:

- La app y sus archivos (incluido el gráfico) quedan guardados en el teléfono: funciona sin conexión.
- No depende del repositorio: si GitHub se cae, no tienes Internet o borras el repositorio, la app instalada sigue funcionando con tus datos.
- Si con conexión hay una versión nueva publicada, se descarga en segundo plano y se estrena la siguiente vez que abras la app.
- No hace falta mantener GitHub Pages activo para usarla, pero **no desinstales la app ni borres sus datos** sin exportar antes una copia.

**Consejos para Xiaomi (HyperOS/MIUI):**

- Si las herramientas de "limpieza" del sistema te ofrecen borrar datos de Chrome o de la app, **no lo aceptes**.
- En *Ajustes → Aplicaciones* (Chrome o la app instalada), permite el almacenamiento y evita restricciones agresivas de batería/datos en segundo plano.
- Exporta una copia de vez en cuando y guárdala fuera del teléfono.

Si prefieres no usar Pages, cualquier alojamiento `https://` privado de tu elección sirve igual para el paso de instalación inicial; la app son archivos estáticos.

### Archivo único (sin instalar)

`python3 tools/build-single-file.py` genera `dist/Reserva-Autoprestamos-offline.html`: toda la app, con el gráfico incrustado, en un solo archivo que no pide nada a Internet. Sirve para abrirla directamente en cualquier navegador, pero **sin instalación**: en el móvil, el navegador puede no conservar los datos de un archivo local de forma fiable. Para el día a día, la PWA instalada es la opción recomendada; con el archivo único, exporta copias con frecuencia.

### Para desarrolladores: abrirla en local

Puedes abrir `index.html` directamente en el navegador del ordenador (funciona sin conexión, pero sin instalación PWA, porque no hay `service worker` en `file://`). Para probar la instalación en local: `python3 -m http.server` en la carpeta del proyecto y abre `http://localhost:8000` (`localhost` sí se considera seguro).

## Privacidad

- Sin analíticas, sin seguimiento, sin cuentas y sin publicidad.
- **Sin el asesor IA, la app no envía ningún dato a ningún sitio.** Con él, solo se envía a Google lo que se explica en la sección del asesor, y solo cuando tú pulsas enviar.
- **No se carga ningún recurso de Internet**: el gráfico (Chart.js 4.4.7, licencia MIT, en `vendor/`) y los iconos (trazos de Lucide, licencia ISC, incrustados en `index.html`) van dentro del proyecto. El diseño es CSS propio.
- La página declara una política de seguridad (`Content-Security-Policy`) con `connect-src https://generativelanguage.googleapis.com` (la única excepción, para el asesor) y sin ningún otro origen externo: el navegador **impide** que la app envíe datos a cualquier otro servidor o cargue recursos de fuera.
- El `service worker` (`sw.js`) solo guarda en el dispositivo los archivos de la propia app; no toca tus datos.

## Tecnología y estructura

HTML5, JavaScript sin frameworks, CSS propio y `localStorage`. Sin Node, sin build, sin backend.

Claves de `localStorage`: `rtr:data:v1` (reserva y préstamos), `rtr:theme`, `rtr:lastBackup`, `rtr:profile:v1`, `rtr:chat:v1`, `rtr:ai:key`, `rtr:ai:model`, `rtr:ai:consent`. Las claves anteriores no han cambiado, así que al actualizar conservas tus datos.

```
index.html              la aplicación (interfaz + lógica; el bloque CORE es la lógica pura de cálculo y validación)
manifest.webmanifest    datos de instalación (nombre, icono, modo independiente)
sw.js                   service worker: guarda la app para uso sin conexión (sube VERSION al cambiar archivos)
vendor/chart.umd.js     Chart.js 4.4.7 (MIT)
icons/                  iconos de la app
tools/                  build-single-file.py: genera la versión de un solo archivo
```
