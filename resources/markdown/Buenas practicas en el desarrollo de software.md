# Buenas prácticas en el desarrollo de software

Principios fundamentales para escribir código mantenible, trabajar efectivamente en equipo y construir productos de software sostenibles a largo plazo.

## ¿Por qué importan las buenas prácticas?

Las buenas prácticas no son reglas arbitrarias, son lecciones aprendidas de años de errores colectivos en la industria. Un código que "funciona" no es suficiente si nadie más (ni tú en 6 meses) puede entenderlo, mantenerlo o extenderlo.

**Beneficios tangibles:**

- ⏰ **Reduce tiempo de debugging:** Un buen historial de commits puede ahorrarte horas o días
- 💰 **Disminuye costos:** El código mantenible es más barato de modificar
- 🚀 **Acelera onboarding:** Nuevos desarrolladores se integran más rápido
- 😌 **Mejora calidad de vida:** Menos estrés, menos bugs en producción
- 🔄 **Facilita evolución:** El producto puede crecer sin colapsar

## 1. La importancia de un buen historial de commits

### El problema común

Mensajes vagos como estos son inútiles cuando necesitas depurar un error meses después:

```bash
fix: make it work
update stuff
changes
fixed bug
wip
asdfasdf
```

### Por qué importa

- **Debugging efectivo:** Cuando algo se rompe, el historial te dice exactamente qué cambió y por qué
- **Context switching:** Retomas proyectos antiguos sin perder tiempo entendiendo qué hiciste
- **Code reviews:** Facilitas la revisión de código para tu equipo
- **Documentación viva:** El historial cuenta la historia evolutiva del proyecto

### Anatomía de un buen mensaje de commit

Usa el formato **Conventional Commits** para consistencia:

```
<tipo>(<alcance>): <descripción corta>

[cuerpo opcional con detalles del por qué]

[footer opcional con referencias]
```

**Tipos comunes:**

```
feat:     Nueva funcionalidad
fix:      Corrección de bug
docs:     Cambios en documentación
style:    Formato (sin cambios de lógica)
refactor: Refactorización de código
test:     Añadir o modificar tests
chore:    Tareas de mantenimiento
perf:     Mejoras de rendimiento
```

### Ejemplos de commits efectivos

**❌ Mal commit:**

```bash
git commit -m "fix: make it work"
```

**✅ Buen commit:**

```bash
git commit -m "fix(auth): prevenir race condition en login simultáneo

El sistema permitía múltiples sesiones si el usuario hacía clic 
en login varias veces rápidamente. Ahora usamos un mutex para 
garantizar que solo se procese una solicitud de login a la vez.

Closes #482"
```

**❌ Mal commit:**

```bash
git commit -m "update"
```

**✅ Buen commit:**

```bash
git commit -m "feat(payments): integrar Stripe para pagos recurrentes

Implementado flujo completo de suscripciones mensuales:
- Creación de customer en Stripe
- Webhooks para eventos de pago
- Página de administración de suscripción para usuarios

Falta por implementar: cancelación proactiva y cambio de plan.
Ver documentación en docs/payments.md

Refs #234"
```

### Reglas de oro para commits

```
1. Primera línea ≤ 50 caracteres (título)
2. Línea en blanco después del título
3. Cuerpo ≤ 72 caracteres por línea
4. Explica el QUÉ y el POR QUÉ, no el CÓMO
5. Usa modo imperativo ("añade" no "añadido")
6. Referencia issues/tickets relevantes
7. Commits atómicos: un cambio lógico = un commit
```

### Herramientas útiles

**Commitizen:** CLI interactivo para commits estructurados

```bash
npm install -g commitizen cz-conventional-changelog

# Configura en tu proyecto
commitizen init cz-conventional-changelog --save-dev --save-exact

# Ahora usa 'git cz' en lugar de 'git commit'
git cz
```

**Commitlint:** Valida formato de commits automáticamente

```bash
npm install --save-dev @commitlint/{cli,config-conventional}

# commitlint.config.js
module.exports = {
  extends: ['@commitlint/config-conventional']
};

# Añade hook de pre-commit
npx husky add .husky/commit-msg 'npx --no -- commitlint --edit "$1"'
```

**Git alias para ver historial legible:**

```bash
# Añade a tu ~/.gitconfig
[alias]
  lg = log --graph --pretty=format:'%Cred%h%Creset -%C(yellow)%d%Creset %s %Cgreen(%cr) %C(bold blue)<%an>%Creset' --abbrev-commit
  
# Uso
git lg
```

## 2. Gestión de la deuda técnica

### Qué es la deuda técnica

**Definición:** Decisiones de diseño o implementación subóptimas que facilitan avance rápido a corto plazo, pero generan costos de mantenimiento a largo plazo.

**Analogía:** Es como una deuda financiera: te da liquidez inmediata, pero pagas intereses con el tiempo.

### Tipos de deuda técnica

```
Deuda deliberada:    Consciente, documentada, justificada
Deuda accidental:    Por desconocimiento o aprendizaje
Deuda por presión:   Por deadlines imposibles (la más común)
Deuda por abandono:  Código viejo que nadie mantiene
```

### El problema de ignorarla

La deuda técnica **siempre se cobra con intereses:**

- 📈 **Intereses crecientes:** Cada feature nueva sobre código malo es más lenta y costosa
- 🐛 **Más bugs:** Código frágil genera más errores en producción
- 😰 **Rotación de talento:** Desarrolladores buenos huyen de codebases terribles
- ⏱️ **Slowdown progresivo:** El equipo es cada vez más lento

### La decisión consciente

**No está mal incurrir en deuda técnica** si:

1. ✅ Es una decisión **consciente** del equipo
2. ✅ Está **documentada** en el código y commits
3. ✅ Tiene un **plan de pago** (cuándo se refactorizará)
4. ✅ El tradeoff tiene **sentido de negocio**

### Cómo documentar deuda técnica

**En el código con comentarios:**

```javascript
// TODO(tech-debt): Esta validación está incompleta
// Solo valida email pero falta teléfono y dirección.
// Necesitamos un validador robusto con Zod o Yup.
// Ticket: #567
// Decisión tomada: 2024-01-15 por presión de deadline.
// Prioridad: Media (refactorizar en Sprint 23)
function validateUser(user) {
  return /\S+@\S+\.\S+/.test(user.email);
}
```

**En commits:**

```bash
git commit -m "feat(validation): añadir validación básica de usuario

TECH DEBT: Implementación rápida para cumplir deadline de Q1.
Solo valida formato de email, falta validación completa de datos.

Plan de refactor: Sprint 23 (marzo 2024)
- Migrar a Zod para validación robusta
- Añadir validación de teléfono, dirección, edad
- Tests unitarios completos

Refs #567"
```

**En documentación centralizada:**

```markdown
# Registro de Deuda Técnica

## TECH-001: Sistema de autenticación legacy
- **Fecha:** 2024-01-10
- **Módulo:** auth/
- **Descripción:** Usando autenticación casera en lugar de OAuth2
- **Razón:** Prioridad en MVP, sin tiempo para OAuth
- **Impacto:** Riesgo de seguridad medio, dificulta integraciones
- **Plan de pago:** Q3 2024 - Migrar a Auth0 o Firebase Auth
- **Esfuerzo estimado:** 3 semanas
- **Owner:** @carlos
```

### Estrategias de pago de deuda

**1. Boy Scout Rule (ver siguiente sección)**

**2. Dedica % del sprint a deuda técnica:**

```
Regla 80/20:
  80% - Nuevas features
  20% - Refactoring y pago de deuda
```

**3. Sprints de limpieza:**

```
Cada 4-6 sprints de features:
  1 sprint completo de refactoring
```

**4. Deuda en Definition of Done:**

```
No se considera "Done" una feature si:
- Genera nueva deuda no documentada
- No paga la deuda del área que modifica
```

## 3. Regla del Boy Scout y refactoring continuo

### La regla de oro

> **"Deja el código siempre mejor de lo que te lo encontraste"**  
> — Principio del Boy Scout aplicado a programación

### Por qué funciona

- **Mejoras incrementales:** Pequeños cambios suman grandes mejoras
- **Sin bloqueos:** No necesitas permiso para mejorar código que tocas
- **Bajo riesgo:** Refactors pequeños son más seguros que grandes rewrites
- **Cultura de calidad:** Se vuelve un hábito del equipo

### Qué hacer en cada visita al código

```
Checklist rápido al tocar un archivo:

□ Renombrar variables ambiguas (x, tmp, data → userId, tempResult, customerData)
□ Extraer funciones largas (>50 líneas) en funciones más pequeñas
□ Eliminar código comentado o muerto
□ Añadir typings si falta (TypeScript)
□ Mejorar nombres de funciones para que sean auto-descriptivas
□ Extraer magic numbers a constantes con nombre
□ Añadir JSDoc/comentarios si la lógica es compleja
□ Simplificar condicionales anidados
□ Eliminar console.logs de debug
```

### Ejemplo de Boy Scout Rule en acción

**Antes (código que te encuentras):**

```javascript
function p(d) {
  let r = 0;
  for(let i=0; i<d.length; i++) {
    if(d[i].s == "active") {
      r += d[i].a * 0.9; // descuento
    } else {
      r += d[i].a;
    }
  }
  return r;
}
```

**Después (código que dejas):**

```javascript
/**
 * Calcula el precio total de una orden aplicando descuento a items activos
 * @param {Array} orderItems - Items de la orden
 * @returns {number} Precio total en USD
 */
function calculateTotalPrice(orderItems) {
  const ACTIVE_DISCOUNT = 0.9;
  
  let total = 0;
  
  for (const item of orderItems) {
    const isActive = item.status === "active";
    const price = item.amount;
    
    total += isActive ? (price * ACTIVE_DISCOUNT) : price;
  }
  
  return total;
}
```

**Mejoras aplicadas:**
- ✅ Nombre descriptivo de función
- ✅ Variables con nombres claros
- ✅ Constante para magic number
- ✅ JSDoc con documentación
- ✅ Lógica más legible
- ✅ for...of en lugar de for clásico

### Cuándo refactorizar

**✅ Buenos momentos:**

```
1-2 días después de lanzar una feature
  → Tienes contexto fresco, ves mejoras obvias

Antes de añadir nueva funcionalidad a un módulo
  → Facilita la adición del nuevo código

Durante code review
  → Dos cerebros ven más oportunidades de mejora

Cuando algo te confunde
  → Si tú no lo entiendes, otros tampoco
```

**❌ Malos momentos:**

```
Justo antes del deadline
  → Alto riesgo, poco tiempo para validar

Sin tests
  → Necesitas red de seguridad antes de refactorizar

En módulos críticos sin entenderlos
  → Puedes romper funcionalidad sutil
```

### La mentalidad peligrosa de "no tocar"

**Mito:** *"Si funciona, no lo toques"*

**Realidad:** En productos que evolucionan constantemente, el código estático se pudre. Lo que hoy funciona, mañana es obsoleto si el resto del sistema cambió.

**Consecuencias del miedo a refactorizar:**

```
Año 1: "Funciona, no lo toques"
Año 2: "Es complicado, mejor no lo toques"
Año 3: "Nadie sabe cómo funciona, NO LO TOQUES"
Año 4: "Necesitamos reescribir todo desde cero"
```

### Refactoring incremental vs Rewrite completo

**Refactoring incremental (✅ recomendado):**

```
Ventajas:
  ✅ Bajo riesgo
  ✅ Valor continuo para el negocio
  ✅ Aprendizaje progresivo
  ✅ No bloquea features

Desventajas:
  ❌ Más lento
  ❌ Requiere disciplina
```

**Rewrite completo (⚠️ úsalo con cuidado):**

```
Ventajas:
  ✅ Arquitectura limpia desde cero
  ✅ Tecnologías modernas

Desventajas:
  ❌ Altísimo riesgo (80% de rewrites fallan)
  ❌ Meses/años sin entregar valor
  ❌ Repites errores del pasado
  ❌ El código viejo sigue evolucionando
```

**Regla:** Prefiere siempre refactoring incremental. Solo rewrite si el ROI es claro y el sistema es pequeño.

## 4. El código es para humanos

### La verdad incómoda

**Pasamos 10x más tiempo leyendo código que escribiéndolo.**

Por cada línea que escribes:
- Lees 10 líneas de código existente para entender contexto
- Revisas 5 archivos relacionados
- Buscas definiciones, referencias, usos
- Debuggeas interacciones complejas

**Conclusión:** Optimiza para lectura, no para escritura.

### Principios de código legible

**1. Nombres descriptivos**

```javascript
// ❌ Malo
function calc(a, b) {
  return a * b * 0.16;
}

// ✅ Bueno
function calculateTaxAmount(subtotal, taxRate) {
  const IVA_PERCENTAGE = 0.16;
  return subtotal * taxRate * IVA_PERCENTAGE;
}
```

**2. Funciones pequeñas con un solo propósito**

```javascript
// ❌ Malo: función que hace demasiado
function processOrder(order) {
  // valida datos (20 líneas)
  // calcula precios (30 líneas)
  // aplica descuentos (25 líneas)
  // genera factura (40 líneas)
  // envía emails (15 líneas)
  // actualiza inventario (20 líneas)
}

// ✅ Bueno: funciones especializadas
function processOrder(order) {
  const validatedOrder = validateOrder(order);
  const pricedOrder = calculatePricing(validatedOrder);
  const finalOrder = applyDiscounts(pricedOrder);
  
  generateInvoice(finalOrder);
  sendOrderConfirmationEmail(finalOrder);
  updateInventory(finalOrder);
  
  return finalOrder;
}
```

**3. Evita comentarios obvios, usa código auto-explicativo**

```javascript
// ❌ Malo: comentario redundante
// Incrementa el contador en 1
counter = counter + 1;

// ❌ Malo: comentario compensa mal nombre
// Obtiene usuarios activos de la BD
const u = await db.query("SELECT * FROM users WHERE status = 1");

// ✅ Bueno: el código se explica solo
const activeUsers = await database.getActiveUsers();
```

**4. Comentarios útiles explican el POR QUÉ, no el QUÉ**

```javascript
// ❌ Malo
// Loop through array
for (let user of users) {
  // ...
}

// ✅ Bueno
// Procesamos usuarios en lotes de 100 para evitar timeout de la BD
// Ver: https://github.com/org/repo/issues/482
for (let i = 0; i < users.length; i += BATCH_SIZE) {
  const batch = users.slice(i, i + BATCH_SIZE);
  await processBatch(batch);
}
```

**5. Consistencia > Preferencia personal**

```
Mejor código "ok" y consistente en todo el proyecto
que código "perfecto" pero diferente en cada archivo.

Usa linters (ESLint, Prettier) para forzar consistencia.
```

### Reducción de carga mental

**Problema:** Código complejo aumenta la carga cognitiva del equipo, ralentiza desarrollo y aumenta bugs.

**Solución:** Simplifica y estructura.

**Técnicas:**

```javascript
// ❌ Alto cognitive load: condicionales anidados
if (user) {
  if (user.isPremium) {
    if (user.subscription.active) {
      if (user.subscription.plan === 'pro') {
        return true;
      }
    }
  }
}
return false;

// ✅ Bajo cognitive load: early returns
function hasProAccess(user) {
  if (!user) return false;
  if (!user.isPremium) return false;
  if (!user.subscription?.active) return false;
  
  return user.subscription.plan === 'pro';
}
```

```javascript
// ❌ Alto cognitive load: lógica dispersa
if (type === 'A' || type === 'B') {
  // 50 líneas de lógica
} else if (type === 'C' || type === 'D') {
  // 40 líneas de lógica
} else {
  // 30 líneas de lógica
}

// ✅ Bajo cognitive load: estrategia pattern
const handlers = {
  A: handleTypeA,
  B: handleTypeB,
  C: handleTypeC,
  D: handleTypeD,
  default: handleDefault
};

const handler = handlers[type] || handlers.default;
handler(data);
```

### Escribe para tu "yo" del futuro

Pregúntate al escribir código:

```
¿Entenderé esto en 6 meses sin contexto?
¿Podría un junior del equipo modificar esto sin romperlo?
¿Puedo explicar esto en 2 minutos a un colega?
```

Si respondes "no" a cualquiera, simplifica.

## 5. Comunicación y expectativas

### El problema de las expectativas desequilibradas

**Escenario típico:**

```
Cliente/Jefe: "Necesito esto para mañana"
Desarrollador: "Ok" (pero sabe que necesita 1 semana)

Resultado:
  - Feature mal hecha con mucha deuda técnica
  - Burnout del desarrollador
  - Cliente insatisfecho con calidad
  - Nadie gana
```

### Negociación efectiva

**Framework de negociación:**

```
1. Escucha la necesidad real del cliente
2. Explica las implicaciones técnicas en lenguaje de negocio
3. Ofrece alternativas con tradeoffs claros
4. Documenta acuerdos y expectativas
```

**Ejemplo de conversación:**

```
❌ Malo:
Cliente: "Necesito esta feature para mañana"
Dev: "Ok" (pero sabe que es imposible)

✅ Bueno:
Cliente: "Necesito esta feature para mañana"
Dev: "Entiendo la urgencia. Déjame explicarte las opciones:

Opción A (1 día): 
  - Feature básica que funciona
  - Sin manejo de errores robusto
  - Alta deuda técnica que ralentizará features futuras
  - Requiere 1 semana de refactor después

Opción B (3 días):
  - Feature completa y robusta
  - Manejo de errores apropiado
  - No genera deuda técnica
  - Facilita features relacionadas en el futuro

Opción C (1 día + 3 días después):
  - MVP mañana para validar con usuarios
  - Versión final en 3 días con feedback incorporado

¿Cuál se alinea mejor con los objetivos del negocio?"
```

### Comunicación proactiva de deuda técnica

**No esperes a que explote, comunica temprano:**

```markdown
Template para comunicar deuda técnica:

Asunto: Deuda técnica acumulada en módulo de pagos

Contexto:
Los últimos 3 sprints priorizamos velocidad sobre calidad en el 
módulo de pagos para cumplir con el lanzamiento de Q1.

Situación actual:
- 15 TODOs marcados como tech-debt
- 40% de código sin tests
- Tiempo de añadir features aumentó de 2 días a 5 días

Impacto si no se atiende:
- Más bugs en producción ($$$ en reembolsos)
- Velocidad del equipo seguirá disminuyendo
- Riesgo de incidente mayor (downtime)

Propuesta:
Dedicar el próximo sprint (2 semanas) a refactorizar el módulo:
- Añadir tests completos
- Refactorizar las 3 funciones más complejas
- Documentar flujos críticos

ROI esperado:
- 50% menos bugs en pagos
- Velocidad de desarrollo vuelve a 2 días por feature
- Reducción de estrés del equipo
```

### Educar a stakeholders no técnicos

**Usa analogías que entiendan:**

```
Deuda técnica = Mantenimiento de un carro
  "Puedes ignorar el cambio de aceite por meses, 
   pero eventualmente el motor se arruina y 
   sale 10x más caro"

Refactoring = Limpiar la cocina mientras cocinas
  "Es más fácil limpiar conforme ensucias que 
   tener que pasar 3 horas limpiando al final"

Tests = Cinturón de seguridad
  "No lo necesitas hasta que lo necesitas, 
   y en ese momento salva vidas"
```

## 6. Aprender de los errores: Postmortems

### Todos rompemos producción

**Verdad universal:** Si programas tiempo suficiente, romperás producción. Lo importante es cómo reaccionas.

### Qué NO hacer después de un incidente

```
❌ Culpar a una persona
❌ Ocultar el error
❌ "No pasó nada grave, sigamos"
❌ Parche rápido sin entender la causa raíz
❌ "Eso no puede pasar de nuevo" (sin acciones preventivas)
```

### Qué SÍ hacer: Documento Postmortem

**Postmortem** (o retrospectiva de incidente) es un documento que analiza:

1. **Qué pasó:** Descripción del incidente
2. **Por qué pasó:** Análisis de causa raíz
3. **Cómo lo solucionamos:** Línea de tiempo de la resolución
4. **Cómo prevenimos que pase de nuevo:** Acciones concretas

**Regla de oro:** Cultura blameless (sin culpas). El objetivo es aprender, no castigar.

### Template de documento Postmortem

```markdown
# Postmortem: [Título del incidente]

## Resumen ejecutivo
Descripción en 2-3 líneas del incidente y su impacto.

## Metadata
- **Fecha del incidente:** 2024-01-15
- **Duración:** 2 horas 35 minutos
- **Severidad:** Crítica (Producción completamente caída)
- **Impacto:** 10,000 usuarios afectados, $5,000 en pérdidas estimadas
- **Detección:** Alerta automática de Datadog a las 14:23
- **Resolución:** Rollback del deployment a las 16:58

## Línea de tiempo

**14:00** - Deploy de versión 2.3.4 a producción
**14:23** - Primera alerta de error rate >50%
**14:25** - Equipo de guardia notificado
**14:30** - Confirmado: API de pagos retornando 500
**14:45** - Inicio de investigación en logs
**15:15** - Identificada causa raíz: query SQL sin índice
**15:30** - Decisión de rollback en lugar de hotfix
**15:45** - Rollback iniciado
**16:30** - Rollback completado, esperando propagación
**16:58** - Error rate vuelto a <1%, incidente resuelto
**17:30** - Postmortem meeting con el equipo

## Causa raíz

### Qué pasó
Nueva feature de "historial de pagos" incluía query SQL que 
scaneaba tabla completa de 2M+ registros sin índice.

### Por qué no lo detectamos antes

1. Tests locales usan BD de 100 registros (rápido)
2. Staging tiene 10K registros (aún manejable)
3. No tenemos tests de carga automatizados
4. Code review no incluyó revisión de queries SQL

### Diagrama

[Incluir diagrama de flujo del error]

## Impacto

### Usuarios
- 10,000 usuarios no pudieron completar pagos
- 2,500 tickets de soporte generados
- Experiencia de usuario severamente afectada

### Negocio
- $5,000 en transacciones perdidas
- 2.5 horas de downtime = $X en SLA penalties
- Daño reputacional en redes sociales

### Equipo
- 5 personas trabajando 3 horas = 15 horas-persona
- 2 engineers cancelaron planes personales

## Qué salió bien ✅

- Alertas automáticas funcionaron (detectamos en 23 min)
- Proceso de rollback fue suave y bien documentado
- Comunicación interna clara (Slack #incidents)
- Transparencia con clientes (status page actualizada)

## Qué salió mal ❌

- Query SQL no revisada en code review
- Falta de índices documentados en schema
- No hay tests de performance automatizados
- Deployment en horario de alto tráfico

## Acciones correctivas

### Inmediatas (esta semana)
- [ ] Añadir índice faltante en tabla payments
- [ ] Revisar TODAS las queries del último sprint (owner: @maria)
- [ ] Documentar índices necesarios en schema (owner: @carlos)

### Corto plazo (este mes)
- [ ] Implementar tests de carga con k6 (owner: @juan)
- [ ] Añadir checklist de SQL review en PR template
- [ ] Poblar staging con 500K registros (más realista)
- [ ] Configurar alertas de slow queries (>1s)

### Largo plazo (este quarter)
- [ ] Migrar deployment a horarios de bajo tráfico (2-4 AM)
- [ ] Implementar blue-green deployment para rollback instantáneo
- [ ] Training de performance para todo el equipo
- [ ] Contratar SRE para ownership de reliability

## Lecciones aprendidas

1. **Performance testing es crítico:** Staging debe simular producción
2. **Code review debe incluir impacto de performance**
3. **Deploy timing importa:** Evitar horarios pico
4. **Documentación de schema es fundamental:** Índices, constraints

## Referencias
- Logs: https://datadog.com/logs/incident-12345
- Metrics: https://datadog.com/dashboard/incident
- Slack thread: https://company.slack.com/archives/...
- PR del deploy problemático: https://github.com/org/repo/pull/482
```

### Cultura de postmortems efectivos

**Principios:**

```
1. Blameless: "El sistema falló", no "Juan falló"
2. Accionables: Cada "qué salió mal" tiene una acción preventiva
3. Compartidos: Todo el equipo lee y aprende de cada postmortem
4. Seguimiento: Las acciones se trackean hasta completarse
5. Celebración: Si aprendiste, el incidente tuvo valor
```

### Postmortem para incidentes pequeños también

No esperes al desastre:

```
Incidente crítico:     Postmortem completo (2-3 horas de análisis)
Incidente medio:       Postmortem breve (30 min)
Incidente menor:       "Lessons learned" en Slack (5 min)

Todos dejan aprendizaje documentado.
```

## 7. Calidad humana y soft skills

### La verdad sobre ser senior

**Mito:** Un senior es el que escribe el código más complejo y brillante.

**Realidad:** Un senior es el que **multiplica la efectividad de todo el equipo**.

### Habilidades que importan más que el código

```
Ranking de impacto (según estudios de Google, Microsoft, etc.):

1. Comunicación efectiva
2. Empatía y colaboración
3. Mentoría y enseñanza
4. Resolución de conflictos
5. Capacidad de simplificar lo complejo
...
15. Conocimiento profundo de algoritmos
```

### Ser un "enabler" (facilitador)

**Enabler:** Persona que facilita el trabajo de otros.

**Ejemplos de comportamiento enabler:**

```
✅ Documentar decisiones arquitectónicas
✅ Hacer pair programming con juniors
✅ Responder preguntas en Slack con contexto, no solo respuesta
✅ Dejar el código más legible
✅ Compartir conocimiento en demos técnicas
✅ Crear templates y herramientas que ahorren tiempo al equipo
✅ Revisar PRs con comentarios constructivos y educativos
✅ Celebrar logros de compañeros
```

**Comportamiento opuesto (blocker):**

```
❌ "Ese no es mi problema"
❌ "Lee la documentación" (cuando no hay documentación clara)
❌ Code reviews con "esto está mal" sin explicar el por qué
❌ Gatekeeping ("si no sabes X, no deberías estar aquí")
❌ Reinventar la rueda sin compartir con el equipo
❌ Código "inteligente" que nadie más entiende
```

### Empatía en code reviews

**❌ Code review malo (técnicamente correcto, humanamente terrible):**

```
"Esto está mal. Usa el patrón correcto."
"¿Por qué escribiste esto así?"
"Este código es ilegible."
"Obviamente esto no va a funcionar."
```

**✅ Code review bueno (técnicamente correcto, humanamente constructivo):**

```
"Buen approach. Una alternativa sería usar el patrón Strategy 
aquí, lo cual facilitaría extenderlo en el futuro. 
¿Qué te parece? Ejemplo: [link]"

"Veo que querías optimizar esta parte. El tradeoff es que 
se vuelve menos legible. Para este caso, prefiero priorizar 
claridad sobre micro-optimización. ¿Qué opinas?"

"Este snippet me costó un poco entender a primera vista. 
¿Podrías agregar un comentario explicando el por qué de la 
lógica? Gracias!"
```

**Principios de code review empático:**

```
1. Empieza con algo positivo
2. Pregunta antes de asumir error
3. Explica el "por qué" de tus sugerencias
4. Ofrece ejemplos o links
5. Reconoce cuando algo es preferencia personal vs error real
6. Termina con agradecimiento
```

### La regla de oro del equipo

> **"La gente te recordará por cómo fue trabajar contigo, no por lo complejo de tu código."**

**Reflexión:**
- Tu código brillante será reemplazado en 3-5 años
- Tu impacto en el crecimiento de juniors dura décadas
- La cultura que ayudas a crear sobrevive generaciones de código

### Soft skills críticos para desarrolladores

**1. Comunicación escrita**

```
Escenarios diarios:
  - Documentación técnica
  - Mensajes de commits
  - Code reviews
  - Tickets y RFCs
  - Mensajes en Slack

Tip: Escribe como si tu audiencia no tuviera tu contexto.
```

**2. Pedir ayuda efectivamente**

```
❌ "No funciona, ayuda"

✅ 
"Estoy depurando un error en el módulo de autenticación.

Contexto:
- Intento implementar OAuth2 con Google
- El callback retorna 400

Lo que intenté:
1. Verifiqué las credenciales (correctas)
2. Probé con Postman (mismo error)
3. Revisé los logs (adjunto screenshot)

Hipótesis:
Creo que el redirect_uri no coincide, pero según la
documentación de Google debería ser correcto.

¿Alguien ha trabajado con Google OAuth y puede darle 
un vistazo? [link al código]"
```

**3. Dar y recibir feedback**

```
Dar feedback:
  - Específico, no genérico
  - Enfocado en comportamiento, no persona
  - Con ejemplos concretos
  - En privado si es correctivo

Recibir feedback:
  - No te pongas defensivo
  - Pide ejemplos si es vago
  - Agradece (incluso si no estás de acuerdo)
  - Reflexiona antes de reaccionar
```

**4. Admitir lo que no sabes**

```
✅ "No lo sé, pero lo investigo y te digo"
✅ "No tengo experiencia con eso, ¿me puedes orientar?"
✅ "Buena pregunta, no había considerado ese caso"

❌ Inventar una respuesta
❌ Pretender que sabes
❌ Decir "es obvio" cuando no lo es para ti
```

### Mentoría efectiva

**Como mentor:**

```
Enseña a pescar, no des el pescado:

❌ "Cambia la línea 42 por esto: [código]"

✅ "El error está en la línea 42. ¿Ves por qué 
   ese valor causa el crash? Pista: revisa qué 
   pasa si el array está vacío. Avísame cuando 
   lo encuentres y revisamos juntos."
```

**Como mentee:**

```
Maximiza el aprendizaje:

1. Prepara preguntas específicas
2. Intenta resolver primero
3. Documenta lo que aprendas
4. Aplica el conocimiento
5. Comparte con otros juniors
```

## Recursos adicionales

### Libros recomendados

**Código limpio:**
- *Clean Code* - Robert C. Martin
- *The Pragmatic Programmer* - Hunt & Thomas
- *Refactoring* - Martin Fowler
- *A Philosophy of Software Design* - John Ousterhout

**Soft skills:**
- *The Manager's Path* - Camille Fournier
- *Staff Engineer* - Will Larson
- *Crucial Conversations* - Patterson et al.

**Deuda técnica:**
- *Working Effectively with Legacy Code* - Michael Feathers
- *Software Design X-Rays* - Adam Tornhill

### Blogs y recursos online

- Martin Fowler's Blog (martinfowler.com)
- Joel on Software (joelonsoftware.com)
- Coding Horror - Jeff Atwood
- GitHub Engineering Blog
- Netflix Tech Blog

### Herramientas mencionadas

**Control de versiones:**
- Commitizen: cz-cli.github.io
- Commitlint: commitlint.js.org
- Conventional Commits: conventionalcommits.org

**Code quality:**
- ESLint: eslint.org
- Prettier: prettier.io
- SonarQube: sonarqube.org
- CodeClimate: codeclimate.com

**Testing:**
- Jest: jestjs.io
- k6 (load testing): k6.io
- Cypress: cypress.io

**Documentación:**
- Docusaurus: docusaurus.io
- GitBook: gitbook.com
- Notion: notion.so

### Comunidades

- Dev.to
- Hashnode
- Reddit: r/programming, r/experienceddevs
- Discord: The Programmer's Hangout
- Stack Overflow

## Checklist de buenas prácticas

### Daily checklist

```
□ Commits con mensajes descriptivos
□ Código revisado antes de push
□ Tests pasan localmente
□ Sin console.logs de debug
□ Variables con nombres descriptivos
□ Funciones pequeñas (<50 líneas)
□ Code review empático si revisé PRs
```

### Weekly checklist

```
□ Refactorizar al menos un archivo por Boy Scout Rule
□ Documentar una decisión técnica importante
□ Ayudar a un compañero con algo
□ Aprender algo nuevo (artículo, video, tutorial)
□ Revisar tech debt acumulada
```

### Monthly checklist

```
□ Revisar stack de deuda técnica del proyecto
□ Actualizar documentación obsoleta
□ Compartir conocimiento en demo técnica
□ Retrospectiva personal de code reviews recibidos
□ Medir velocidad del equipo vs mes anterior
```

---

**Fecha:** 05-2023  
**Referencia:** [Buenas prácticas en desarrollo de software](https://www.youtube.com/watch?v=wxTJkgOYJnA)