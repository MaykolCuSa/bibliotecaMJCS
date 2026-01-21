# Mac Mini M4 instalando el sistema operativo en un SSD externo

Dado que mencionaste tener problemas de congelamiento con el emulador **Ryujinx** en un **Mac mini M4**, este método podría serte útil si sospechas que el almacenamiento interno está saturado o si buscas un entorno de alto rendimiento separado para tus emuladores.

### Resumen del proceso de instalación:

1. **Hardware necesario [[01:57](http://www.youtube.com/watch?v=vGZE6w3EvLU&t=117)]:**
* Una carcasa compatible con **Thunderbolt 4** (para aprovechar los puertos del Mac Mini M4).
* Un disco SSD **M.2 NVMe** (por ejemplo, un Samsung 980 Pro o Crucial P3). El autor muestra que por unos 141 € puedes tener 1 TB, mucho más barato que los precios de Apple [[03:19](http://www.youtube.com/watch?v=vGZE6w3EvLU&t=199)].


2. **Preparación del sistema [[03:47](http://www.youtube.com/watch?v=vGZE6w3EvLU&t=227)]:**
* Descarga la imagen de **macOS Sequoia** (o la versión que prefieras) directamente desde la App Store [[03:53](http://www.youtube.com/watch?v=vGZE6w3EvLU&t=233)].
* Conecta el SSD externo y usa la **Utilidad de Discos** para formatearlo con el sistema de archivos **APFS** [[04:12](http://www.youtube.com/watch?v=vGZE6w3EvLU&t=252)].


3. **Instalación del sistema operativo [[04:32](http://www.youtube.com/watch?v=vGZE6w3EvLU&t=272)]:**
* Ejecuta el instalador descargado.
* Al elegir el destino, haz clic en **"Mostrar todos los discos"** y selecciona el **SSD externo** [[04:51](http://www.youtube.com/watch?v=vGZE6w3EvLU&t=291)].
* Puedes elegir transferir tu usuario actual para mantener tus configuraciones y archivos [[05:01](http://www.youtube.com/watch?v=vGZE6w3EvLU&t=301)].


4. **Resultados y Rendimiento [[06:19](http://www.youtube.com/watch?v=vGZE6w3EvLU&t=379)]:**
* El autor muestra velocidades de lectura de hasta **2223 MB/s** en el disco externo [[06:25](http://www.youtube.com/watch?v=vGZE6w3EvLU&t=385)].
* Una vez instalado, el Mac arrancará desde el SSD externo. El disco interno original seguirá apareciendo y podrá usarse como almacenamiento secundario [[05:43](http://www.youtube.com/watch?v=vGZE6w3EvLU&t=343)].



**Nota para tu caso con Ryujinx:** Si decides probar esto, asegúrate de que el SSD y la carcasa sean de alta calidad (Thunderbolt 4/USB4), ya que los emuladores exigen mucho intercambio de datos y una conexión inestable podría causar precisamente los cierres o congelamientos que mencionaste.