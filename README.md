# Reserva · Autopréstamos

Gestor personal, visual y sencillo para controlar **una reserva de dinero en Trade Republic** y los **autopréstamos** que te haces desde ella y devuelves poco a poco en cuotas.

Es una única página (`index.html`) que funciona en el móvil y en el ordenador, sin servidor, sin cuentas y sin dependencias que instalar.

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

## Cálculos

- Todo el dinero se calcula en **céntimos enteros**, así que no hay errores de decimales de JavaScript.
- Las cuotas son iguales (redondeadas hacia abajo al céntimo) y **la última absorbe la diferencia**. Ejemplo: 1.000 € en 3 cuotas → 333,33 € + 333,33 € + 333,34 € = 1.000,00 € exactos. Nunca queda una deuda residual de céntimos.
- Fechas de cuotas: la cuota 1 corresponde a la **fecha de la primera cuota** que indicas y las siguientes, una por mes (si el día no existe en un mes, se usa el último día de ese mes). La fecha de fin es la de la última cuota.
- Reglas que la app nunca permite romper: capital autoprestado mayor que la reserva, dinero disponible negativo, capital pendiente negativo o más cuotas pagadas que totales.
- Límites: importes hasta 10.000.000,00 €, de 1 a 120 cuotas y 500 registros.

## Copia de seguridad y restauración

Tus datos se guardan automáticamente en este navegador (`localStorage`) y permanecen aunque lo cierres.

Pero **solo existen en ese navegador y dispositivo**. Si borras los datos del navegador, cambias de móvil o (en iPhone) pasas muchos días sin abrir la web, el navegador puede eliminarlos. Por eso conviene exportar una copia de vez en cuando:

- **Exportar datos** (botón de la base de datos, arriba a la derecha) descarga `reserva-trade-republic-backup-AAAA-MM-DD.json`. Un punto ámbar en ese botón te avisa si hace más de 30 días de la última copia.
- **Importar datos** lee un archivo exportado antes. Se **valida por completo** antes de tocar nada: si el archivo no es válido o es incoherente (por ejemplo, deuda mayor que la reserva), no se cambia ningún dato. Si es válido, te pide confirmación antes de reemplazar los datos actuales.

Para pasar tus datos a otro móvil: exporta en el antiguo, envíate el archivo e impórtalo en el nuevo.

Los importes del JSON están en céntimos (`reserveCents`, `amountCents`).

## Publicar en GitHub Pages

La app es un único archivo estático, así que se publica tal cual:

1. En el repositorio, ve a **Settings → Pages**.
2. En *Build and deployment*, elige **Deploy from a branch**, rama **`main`** y carpeta **`/ (root)`**, y guarda.
3. En uno o dos minutos estará disponible en `https://<tu-usuario>.github.io/reserva-trade-republic/`.

Añádela a la pantalla de inicio de tu móvil desde el menú del navegador para abrirla como una app.

> Los datos se guardan por dirección web. Si cambias la URL (o abres el archivo en local), verás los datos vacíos: usa la copia de seguridad para trasladarlos.

## Privacidad

- Sin analíticas, sin seguimiento, sin cuentas, sin publicidad y sin envío de datos.
- La página declara una política de seguridad (`Content-Security-Policy`) con `connect-src 'none'`: el navegador **impide** que la app envíe datos a ningún servidor.
- Lo único que se descarga de Internet son dos librerías de interfaz desde jsDelivr, con versión fija y verificación de integridad (SRI): **Chart.js 4.4.7** (gráfico) y **Lucide 0.469.0** (iconos). Si no hay conexión, la app sigue funcionando: el gráfico se dibuja con CSS y solo faltan los iconos.
- El estilo es CSS propio dentro de `index.html`; no depende de ninguna CDN.

## Tecnología

HTML5, JavaScript sin frameworks, CSS propio, Chart.js y Lucide por CDN, y `localStorage`. Sin Node, sin build, sin backend.

La lógica de cálculo y validación está agrupada y sin dependencias del DOM en el bloque `CORE` de `index.html`.
