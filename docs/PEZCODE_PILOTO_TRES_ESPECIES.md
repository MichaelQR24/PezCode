# PEZCODE — ESPECIFICACIÓN DEL PILOTO EDITORIAL V2 EN TRES ESPECIES (TAREA E)

**Fecha de revisión:** 31 de octubre de 2026  
**Propósito:** Especificar en detalle la versión V2 de tres fichas piloto con necesidades biológicas e intenciones de búsqueda radicalmente distintas:
1. **`/atlas/betta`** (*Betta splendens*) — Enfoque en montaje real, flujo de agua, temperatura y territorialidad.
2. **`/atlas/barbo-tigre`** (*Puntigrus tetrazona*) — Enfoque en tamaño de cardumen, actividad natatoria y matriz de convivencia.
3. **`/atlas/ancistrus`** (*Ancistrus sp.*) — Enfoque en identificación frente a especies gigantes, uso de troncos como refugio y pastoreo de biofilm, y cuidados del fondo.

> **Cumplimiento de restricciones:**
> - No se reutilizan automáticamente todos los apartados de la antigua plantilla (se eliminan los bloques clónicos de *4 Enfermedades*, *6 Errores*, *Curiosidad #4* y *6 FAQs genéricas*).
> - No se inventan parámetros científicos ni citas: se contrastan los datos actuales de Supabase (`scripts/fish-data-backup.json`) frente a `app/atlas/fishUniqueContent.ts` y se señalan explícitamente los puntos que deben unificarse.
> - Se mantienen intactas las URLs de las variedades asociadas (`/atlas/betta-halfmoon`, `/atlas/betta-crowntail`, `/atlas/betta-plakat`, `/atlas/betta-dumbo`, `/atlas/barbo-tigre-albino`, `/atlas/barbo-tigre-verde`, `/atlas/barbo-tigre-glofish`).

---

## 1. COMPARATIVA DE ARQUITECTURA DE SECCIONES (SIN PLANTILLA COMPARTIDA)

| Orden | Ficha Piloto 1: `/atlas/betta` | Ficha Piloto 2: `/atlas/barbo-tigre` | Ficha Piloto 3: `/atlas/ancistrus` |
| :-: | :--- | :--- | :--- |
| **Intención de búsqueda principal** | *«Cómo montar un acuario real para un Betta, qué filtro/calentador usar y si puede vivir con otros peces»* | *«Por qué el Barbo Tigre muerde aletas, cuántos debo tener en cardumen y con qué peces es compatible»* | *«Cómo saber si mi limpiafondos es un Ancistrus que no crece demasiado, qué come además de algas y cómo cuidarlo»* |
| **Sección 1** | **Ficha Biométrica y Parámetros Base** + Navegador a sus 4 variedades (`/atlas/betta-plakat`, `/atlas/betta-halfmoon`, `/atlas/betta-crowntail`, `/atlas/betta-dumbo`) | **Ficha Biométrica y Parámetros Base** + Navegador a sus 3 variedades (`/atlas/barbo-tigre-verde`, `/atlas/barbo-tigre-albino`, `/atlas/barbo-tigre-glofish`) | **Ficha Biométrica y Parámetros Base** + Alerta de tamaño adulto (`12-15 cm`) |
| **Sección 2** | **Arquitectura del Acuario para Betta: Volumen Mínimo (`20L`), Hidráulica de Flujo Suave y Cobertura** | **Dinámica de Cardumen (Grupo de `8-10+`): Cómo el Tamaño del Grupo Regula su Conducta** | **Identificación en Acuario: *Ancistrus* (`12-15 cm`) frente a *Pleco Común* (*Hypostomus*, `50 cm+`)** |
| **Sección 3** | **Fisiología del Órgano Laberinto y Control Térmico** | **Requisitos de Espacio Horizontal, Corriente y Oxigenación** | **Ecología Trófica: El Papel de los Troncos (Refugio y Pastoreo de Biofilm) y los Vegetales** |
| **Sección 4** | **Territorialidad Intraespecífica y Reglas Estrictas de Convivencia** | **Matriz de Convivencia: Especies Compatibles vs. Especies de Aletas Largas en Riesgo** | **Hábitos Nocturnos, Territorialidad en el Fondo y Dimorfismo Sexual (Tentáculos Rostrales)** |
| **Sección 5** | **Nutrición Carnívora/Insectívora y Prevención de Sobrealimentación** | **Nutrición Omnívora para Nadadores de Alta Actividad** | **Cuidados del Sustrato, Calidad del Agua y Precaución ante Tratamientos Químicos** |
| **Sección 6** | **3 Preguntas Frecuentes Exclusivas del Betta + Referencia Técnica FishBase (`/summary/4778`)** | **3 Preguntas Frecuentes Exclusivas del Barbo Tigre + Referencia Técnica FishBase (`/summary/4766`)** | **3 Preguntas Frecuentes Exclusivas del Ancistrus + Referencia Técnica (Pendiente sustituir enlace Wikipedia)** |

---

## 2. ESPECIFICACIÓN DETALLADA — PILOTO 1: `/atlas/betta` (*Betta splendens*)

### 2.1. Contraste de datos existentes en el repositorio (Sin inventar parámetros)
| Campo | Valor actual en Supabase (`fish-data-backup.json`) | Valor actual en `fishUniqueContent.ts` (`L10-20`) | Decisión editorial para el Piloto V2 |
| :--- | :--- | :--- | :--- |
| **Nombre científico** | `Betta splendens` | `Betta splendens` | Mantener `Betta splendens`. |
| **Temperatura** | `24-30°C` | `26-28°C` (en `careTip` `L18`) y `26-30°C` (en `habitatDetail` `L19`) | Mostrar el rango de la base de datos (`24-30°C`) e indicar en prosa que dentro de ese rango se recomienda mantener una temperatura tropical estable sin fluctuaciones bruscas (ej. `26-28°C` con calentador termostático). |
| **pH** | `6.0 - 7.5` | `pH 5.5-7.0` (`L19`) | Unificar el texto con el rango de cabecera (`pH 6.0 - 7.5`, neutro a ligeramente ácido) eliminando la contradicción `5.5-7.0` del cuerpo. |
| **Dureza (GH)** | `5 - 15 dGH` | No especifica GH numérico | Mantener `5 - 15 dGH`. |
| **Acuario mínimo** | `Mínimo 20 Litros. Filtro de flujo suave obligatorio.` | `mínimo 20 litros reales con calentador y filtro de esponja` (`L18`) | Consistente (`Mínimo 20 Litros` con filtro de flujo suave y calentador). |
| **Referencia actual** | `https://www.fishbase.se/summary/4778` (*"Ichthyology of Thailand" por Dr. Nonn Panitvong*) | — | Conservar la URL específica de FishBase (`https://www.fishbase.se/summary/4778`), corrigiendo la etiqueta descriptiva para que refleje fielmente el registro de *Betta splendens* en FishBase sin atribuir un título genérico no verificado. |

### 2.2. Desarrollo de secciones propuestas para `/atlas/betta`
1. **Resumen de intención de búsqueda (Lead):**
   - Explica desde el primer párrafo que *Betta splendens* es un pez tropical laberíntido que requiere un acuario ciclado de **mínimo 20 litros**, calentador estable (`24-30°C`, óptimo constante en torno a `26-28°C`) y un filtro de caudal muy suave que no arrastre sus aletas.
2. **Sección 1 — Montaje del acuario, control del flujo y cobertura:**
   - Integra la información verificada de `fish.habitat`, `fish.engineerTip` y `fishUniqueContent.betta.habitatDetail`: en su entorno de origen en Tailandia (cuenca del Mekong) habita en arrozales y canales de vegetación densa y aguas tranquilas.
   - Explica por qué las variedades de aletas largas se agotan ante corrientes fuertes y cómo configurar un filtro de esponja o atenuar la salida del filtro, utilizando plantas naturales de hoja ancha (*Anubias*, *Cryptocoryne*, *Helecho de Java*) y plantas flotantes (*Salvinia*, *Pistia*) que tamizan la luz, junto con hojas secas de Catappa que liberan taninos beneficiosos.
   - Destaca la necesidad de tapa o cobertura superior porque es un saltador ágil y porque necesita respirar aire templado y húmedo en la interfaz agua-aire.
3. **Sección 2 — El órgano laberinto y la importancia del calentador:**
   - Desarrolla el contenido de `fishUniqueContent.betta.curiosities[0]` y `careTip`: el órgano laberinto le permite tomar oxígeno atmosférico en la superficie, lo que explica cómo sobrevive temporalmente en volúmenes reducidos de transporte, pero no sustituye la filtración biológica ni el control térmico en su mantenimiento definitivo.
4. **Sección 3 — Territorialidad y convivencia:**
   - Basado en `fish.behavior` (*"Extremadamente territorial entre machos. Debe vivir solo o con especies muy seleccionadas."*) y `fish.compatibility` (*"Incompatibles con otros Bettas o peces de aletas largas/colores vivos como Guppys."*):
   - Aclara que nunca deben mantenerse dos machos juntos y que, en caso de compartir acuario (en volúmenes superiores a 20L con abundante vegetación), debe evitarse cualquier especie de aletas largas o colores llamativos (como *Guppys*) y peces mordisqueadores de aletas.
5. **Sección 4 — Alimentación e hidratación de gránulos:**
   - Integra `fish.feeding` (*"Carnívoro con tendencia insectívora. Gránulos específicos para Betta, artemia, larva roja y daphnia."*) y `fish.engineerTip` (*"Remoja los pellets 2 minutos antes de dárselos para evitar que se hinchen en su estómago y le causen vejiga natatoria."*): protocolo práctico de alimentación en pequeñas tomas sin sobrealimentar.
6. **Sección 5 — Variedades de *Betta splendens* en el Atlas (Navegación interna sin duplicación):**
   - Presenta un cuadro comparativo que enlaza limpiamente a las 4 fichas de variedades existentes en PezCode:
     - [Betta Plakat (`/atlas/betta-plakat`)](file:///c:/Users/USER/Desktop/PezCode/app/atlas/fishUniqueContent.ts#L43-L53): aleta corta, nado más ágil y cercano al fenotipo original.
     - [Betta Halfmoon (`/atlas/betta-halfmoon`)](file:///c:/Users/USER/Desktop/PezCode/app/atlas/fishUniqueContent.ts#L21-L31): cola en media luna de 180°, máxima exigencia de corriente nula.
     - [Betta Crowntail (`/atlas/betta-crowntail`)](file:///c:/Users/USER/Desktop/PezCode/app/atlas/fishUniqueContent.ts#L32-L42): membrana interradial reducida con radios prolongados.
     - [Betta Dumbo (`/atlas/betta-dumbo`)](file:///c:/Users/USER/Desktop/PezCode/app/atlas/fishUniqueContent.ts#L54-L64): aletas pectorales ampliadas que requieren decoración libre de aristas.
7. **Sección 6 — Preguntas Frecuentes Específicas (3 FAQs):**
   - *¿Por qué un Betta necesita calentador y filtro si tiene órgano laberinto?*
   - *¿Por qué es importante remojar los gránulos antes de alimentar al Betta?*
   - *¿Cómo funciona el nido de burbujas durante la reproducción del Betta?* (Sin enlazar a `/aprende/guppys`; enlaza a `/aprende/bettas` o `/aprende/enfermedades` según corresponda).

---

## 3. ESPECIFICACIÓN DETALLADA — PILOTO 2: `/atlas/barbo-tigre` (*Puntigrus tetrazona*)

### 3.1. Contraste de datos existentes en el repositorio (Sin inventar parámetros)
| Campo | Valor actual en Supabase (`fish-data-backup.json`) | Valor actual en `fishUniqueContent.ts` (`L461-471`) | Decisión editorial para el Piloto V2 |
| :--- | :--- | :--- | :--- |
| **Nombre científico** | `Puntigrus tetrazona` | `Puntigrus tetrazona` | Mantener `Puntigrus tetrazona`. |
| **Temperatura** | `20-26°C` | `23-27°C` (`L470`) | Mostrar el rango de la base de datos (`20-26°C`) y eliminar del cuerpo la cifra discordante `23-27°C` hasta verificar el rango definitivo. |
| **pH** | `6.0 - 8.0` | `pH 6.0-7.0` (`L470`) | Mostrar el rango de la base de datos (`6.0 - 8.0`) y eliminar la contradicción interna `6.0-7.0`. |
| **Dureza (GH)** | `5 - 19 dGH` | `GH 5-15` (`L470`) | Mostrar `5 - 19 dGH` sin contradicción en el texto. |
| **Acuario mínimo** | `Mínimo 80 Litros. Necesita espacio abierto para nadar.` | `mínimo 100L` (en `careTip` `L469`) | Mostrar `Mínimo 80 Litros` (según BD) recomendando 100L+ cuando se mantienen grupos amplios o compañeros de tanque. |
| **Tamaño de grupo** | `mínimo 8-10 ejemplares` (`fish.engineerTip`) / `6 son un desastre, 12 son ciudadanos modelo` (`L462`) | `8-10+` (`L462`) y `10-12+` (`L469`) | Destacar el consenso interno del código: **mínimo 8 a 12 ejemplares** para diluir la jerarquía dentro del grupo. |
| **Referencia actual** | `https://www.fishbase.se/summary/4766` | — | Conservar el enlace específico verificado a FishBase (`https://www.fishbase.se/summary/4766`). |

### 3.2. Desarrollo de secciones propuestas para `/atlas/barbo-tigre`
1. **Resumen de intención de búsqueda (Lead):**
   - Explica directamente por qué el *Barbo Tigre* (*Puntigrus tetrazona*) tiene fama de mordisqueador de aletas y cómo su comportamiento cambia por completo cuando se mantiene en un **cardumen de al menos 8 a 12 individuos** en un acuario de **mínimo 80 a 100 litros** con espacio longitudinal despejado.
2. **Sección 1 — Dinámica social del cardumen y conducta de picoteo:**
   - Basado en `fish.behavior` (*"Muy activo y juguetón, pero famoso por morder las aletas de peces lentos."*), `fish.engineerTip` (*"Mantén un grupo grande (mínimo 8-10 ejemplares). De esta forma, canalizan su jerarquía y juegos entre ellos..."*) y `fishUniqueContent['barbo-tigre']`:
   - Explica su jerarquía interna (incluyendo su postura característica cabeza abajo a 45° como señal social, `L464`) y por qué los grupos reducidos (3–5 peces) redirigen la persecución hacia otras especies del acuario.
3. **Sección 2 — Configuración del espacio de nado y corriente:**
   - Basado en `fish.habitat` (*"Arroyos claros o turbios de corriente moderada y abundante vegetación."*): diseño con vegetación resistente en los márgenes (*Cryptocoryne*, *Microsorum*, *Rotala*) y zona central abierta con filtración bien oxigenada.
4. **Sección 3 — Matriz de convivencia (Con quién sí y con quién no):**
   - Basado en `fish.compatibility` (*"Incompatible con Bettas, Escalares o Guppys. Ideal con otros barbos, botias o loricáridos."*) y `careTip` (`L469`):
   - **Incompatibles:** Peces lentos o de aletas largas (*Bettas*, *Guppys*, *Escalares*, *Gouramis*).
   - **Compatibles:** Peces rápidos de zona media o especies de fondo robustas (*Corydoras*, *Loricáridos*, *Locha Kuhli*, *Danio rerio*).
5. **Sección 4 — Alimentación omnívora y reproducción por dispersión:**
   - Integra `fish.feeding` (*"Omnívoro voraz. Escamas, gránulos, vegetales hervidos y alimento vivo."*) y `reproductionTip` (`L468`: dispersor de hasta 300–500 huevos entre plantas finas, requiriendo retirar a los padres tras la puesta).
6. **Sección 5 — Variedades de *Puntigrus tetrazona* en el Atlas:**
   - Enlaza y explica que forman un mismo cardumen con las 3 variedades presentes en el catálogo:
     - [Barbo Tigre Verde (`/atlas/barbo-tigre-verde`)](file:///c:/Users/USER/Desktop/PezCode/app/atlas/fishUniqueContent.ts#L494-L504)
     - [Barbo Tigre Albino (`/atlas/barbo-tigre-albino`)](file:///c:/Users/USER/Desktop/PezCode/app/atlas/fishUniqueContent.ts#L472-L482)
     - [Barbo Tigre GloFish® (`/atlas/barbo-tigre-glofish`)](file:///c:/Users/USER/Desktop/PezCode/app/atlas/fishUniqueContent.ts#L483-L493)
7. **Sección 6 — Preguntas Frecuentes Específicas (3 FAQs):**
   - *¿Por qué mis Barbos Tigre persiguen o muerden las aletas de otros peces?*
   - *¿Puedo combinar Barbos Tigre normales, Verdes y Albinos en el mismo grupo?*
   - *¿Por qué adoptan una posición inclinada con la cabeza hacia abajo?*

---

## 4. ESPECIFICACIÓN DETALLADA — PILOTO 3: `/atlas/ancistrus` (*Ancistrus sp.*)

### 4.1. Contraste de datos existentes en el repositorio (Sin inventar parámetros)
| Campo | Valor actual en Supabase (`fish-data-backup.json`) | Valor actual en `fishUniqueContent.ts` (`L428-438`) y `/aprende/guia-loricariidos` | Decisión editorial para el Piloto V2 |
| :--- | :--- | :--- | :--- |
| **Nombre científico** | `Ancistrus sp.` | `Ancistrus` (error en `L430` llamándolo *"Plecostomus Común"*, mientras `L435` lo diferencia de *Hypostomus plecostomus*) | Mantener `Ancistrus sp.` y corregir de inmediato la confusión con el *Plecostomus común* en el texto inicial. |
| **Temperatura** | `23-27°C` | `22-28°C` (`L437`) | Mostrar `23-27°C` (según BD) y eliminar la cifra discordante `22-28°C` del texto inferior. |
| **pH** | `6.5 - 7.5` | `pH 6.0-7.5` (`L437`) | Mostrar `6.5 - 7.5` (según BD) y unificar el texto. |
| **Dureza (GH)** | `5 - 15 dGH` | `GH 2-15` (`L437`) | Mostrar `5 - 15 dGH` (según BD) y unificar el texto. |
| **Acuario mínimo** | `Mínimo 80 Litros. Necesitan troncos de madera natural para la digestión (celulosa).` | En `fishUniqueContent.ts` y `page.tsx` se matiza científicamente sin atribuir xilofagia obligatoria. | Mantener `Mínimo 80 Litros` recomendando troncos naturales como refugio diurno y superficie de pastoreo de biofilm (corrigiendo el mito de la digestión esencial de celulosa). |
| **Referencia actual** | `https://de.wikipedia.org/wiki/Hans_A._Baensch` (*"Catfishes of South America" por Hans A. Baensch*) | — | **Pendiente de verificación / reemplazo:** Sustituir el enlace a la biografía en alemán de Wikipedia por una fuente taxonómica directa de *Ancistrus* en FishBase o PlanetCatfish tras validación del propietario. |

### 4.2. Desarrollo de secciones propuestas para `/atlas/ancistrus`
1. **Resumen de intención de búsqueda (Lead):**
   - Presenta al *Ancistrus* como el loricárido ideal para acuarios domésticos de **80 litros o más** gracias a su tamaño adulto contenido (**12–15 cm**), aclarando desde el inicio su diferencia frente al Pleco común gigante y el papel de la **madera natural sumergida** como refugio y superficie de pastoreo de biofilm junto a su alimentación específica de fondo.
2. **Sección 1 — Identificación clave: *Ancistrus* (`12-15 cm`) vs. *Pleco Común* (`50 cm+`):**
   - Basado en `fishUniqueContent.ancistrus.curiosities[2]` (`L435`): explica cómo distinguirlos para evitar el error de compra más frecuente en tiendas, destacando el tamaño adulto máximo del *Ancistrus* (12–15 cm) y la presencia de tentáculos carnosos ramificados en el hocico de los machos adultos (`L430, L432`).
3. **Sección 2 — Ecología trófica: El papel de los troncos (refugio y biofilm) y los vegetales:**
   - Integra `fish.aquarium`, `fish.feeding` y `fishUniqueContent.ancistrus.curiosities[1]`:
   - Explica de forma científicamente prudente que *Ancistrus* utiliza los troncos (*Mopani*, raíces naturales) como refugio diurno y como superficie de pastoreo donde raspa biofilm, perifiton y microorganismos (sin atribuirle xilofagia obligatoria ni digestión esencial de celulosa/lignina, propia de géneros especializados como *Panaque*), y que las algas de los cristales no bastan para alimentarlo: requiere obleas de fondo y vegetales escaldados (calabacín, pepino) retirando los restos a las pocas horas (`fish.engineerTip`).
4. **Sección 3 — Comportamiento crepuscular, refugios y convivencia en el fondo:**
   - Basado en `fish.behavior` (*"Nocturnos y pacíficos. Pasan el día pegados a cristales o troncos."*) y `fish.compatibility` (*"Muy pacífico con casi cualquier pez, pero territorial con otros Ancistrus machos en espacios pequeños."*):
   - Explica cómo disponer cuevas (tubos cerámicos, pizarra o huecos bajo troncos), por qué es pacífico con peces de columna media/alta y *Corydoras*, y por qué no deben juntarse dos machos adultos en acuarios pequeños.
5. **Sección 4 — Dimorfismo sexual y cuidado parental del macho en cueva:**
   - Basado en `fishUniqueContent.ancistrus.reproductionTip` (`L436`) y `curiosities[0]` (`L432`): explica la diferencia entre machos (tentáculos prominentes en el hocico) y hembras (hocico liso o con tentáculos marginales mínimos), y cómo el macho ventila y protege la puesta dentro de una cueva durante 5–7 días hasta la eclosión.
6. **Sección 5 — Enlace a la Guía Maestra de Loricáridos y Preguntas Frecuentes (3 FAQs):**
   - Conecta directamente con `/aprende/guia-loricariidos` (ahora activa gracias a la corrección de la clave `'Loricáridos'`) y responde 3 preguntas específicas:
     - *¿Cómo distingo un Ancistrus de un Pleco común que crece medio metro?*
     - *¿Qué función cumplen los troncos de madera natural en el acuario del Ancistrus?*
     - *¿Cada cuánto debo darle calabacín o pepino y cuándo debo retirarlo del agua?*
