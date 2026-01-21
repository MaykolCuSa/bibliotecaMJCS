# HTTP PUT y PATCH al desarrollar una API REST

Aquí tienes los puntos clave:

### 1. HTTP PUT: Reemplazo Total [[00:28](http://www.youtube.com/watch?v=94khbVROnGw&t=28)]

* **Intención:** Tomar los datos que vienen en el cuerpo de la petición y asignarlos tal cual al recurso especificado en la URL.
* **Funcionamiento:** Se espera que envíes la representación completa del recurso. Es como decir: "aquí tienes la nueva versión completa de este usuario; reemplaza la anterior por esta" [[00:43](http://www.youtube.com/watch?v=94khbVROnGw&t=43)].
* **Desventaja:** Puede ser ineficiente si solo quieres cambiar un dato pequeño, ya que te obliga a enviar campos que no han cambiado (como la foto de perfil o la fecha de registro) [[00:58](http://www.youtube.com/watch?v=94khbVROnGw&t=58)].

### 2. HTTP PATCH: Modificación Parcial [[01:03](http://www.youtube.com/watch?v=94khbVROnGw&t=63)]

* **Intención:** Enviar una lista de cambios específicos sobre un recurso existente.
* **Funcionamiento:** Solo envías los campos que deseas modificar. El servidor recibe esos campos, actualiza únicamente esos valores en la base de datos y deja el resto del recurso exactamente como estaba [[01:14](http://www.youtube.com/watch?v=94khbVROnGw&t=74)].
* **Ejemplo:** Si envías un JSON solo con el correo electrónico mediante un PATCH, el servidor debería cambiar el email y mantener intactos el nombre, la ID y demás información del usuario [[01:24](http://www.youtube.com/watch?v=94khbVROnGw&t=84)].

### Conclusión práctica [[00:00](http://www.youtube.com/watch?v=94khbVROnGw&t=0)]

Aunque en el mundo laboral a veces se usan indistintamente o no se valora estrictamente la diferencia, conocerla es fundamental para diseñar APIs eficientes y alineadas con los estándares de HTTP. **PUT** es para reemplazos completos y **PATCH** es para actualizaciones parciales.