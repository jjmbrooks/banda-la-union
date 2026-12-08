# Fábrica de Software

Juego de clasificación en tiempo real para **Cultura Digital I** (prepa, 1.er año). Se juega en el celular, de forma individual (o en equipo, si el docente lo indica).

**Jugar:** https://jjmbrooks.github.io/banda-la-union/

## De qué se trata
En el Tianguis Digital de La Unión, los programas llegan en cajas por una banda. Cada caja trae su **precio** ($0 GRATIS o $$ DE PAGO) y su **candado** (🔓 código que se puede ver o 🔒 código cerrado). Hay que tocar el contenedor correcto antes de que la caja cruce la raya:

- **LIBRE**: puedes ver, cambiar y compartir el programa (aunque se venda).
- **GRATIS, NO LIBRE**: no cuesta, pero su código está cerrado.
- **DE PAGO, PRIVATIVO**: cuesta y su código está cerrado.

La banda empieza lenta y se acelera en tres tramos. Al final llegan los pedidos de los negocios de La Unión (la fonda, la radio comunitaria, el puesto del mercado), un programa libre que se vende y las etiquetas de acento de software libre y código abierto. Cada error muestra una frase corta que explica por qué. Una partida dura unos 3 minutos y se puede repetir.

Al terminar aparecen el **ticket de salida** (con «Ver modelo») y una **tarjeta de logro** con los nombres, que se puede compartir por WhatsApp o descargar.

## Privacidad
Sin servidor y sin recolección de datos. Los nombres solo se guardan en el propio celular (localStorage) para la tarjeta, y la tarjeta se crea en el celular. El juego no hace peticiones externas y funciona sin internet una vez cargado. El sonido está apagado de inicio.

## Cómo se hizo
Se partió de la plantilla de género **`conveyor-action`** de [Game-Anything](https://github.com/HKUDS/Game-Anything) (HKUDS, licencia MIT) con `ga init`, y del paquete de estilo **Flat Vector**, con la paleta #EAF5FC / #1F3A5F. Se conservaron el reloj fijo, la compuerta de 3 vías con su raya, la racha, las reacciones de los trabajadores, la aceleración, la pausa, el reintento y el kernel. Se cambiaron los objetos (cajas de programa), las reglas de clasificación, el fondo (un tianguis dibujado en código), los textos (español) y el final.

## Licencias
- Código: MIT (`LICENSE`).
- Tipografía Atkinson Hyperlegible Next: SIL OFL 1.1 (`OFL.txt`).
- Detalle de cada recurso: `THIRD_PARTY.md`.
