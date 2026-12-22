# Ticket Triage NLP — contexto para Claude

## Quién soy y cómo quiero aprender
- Soy John, estudiante de software. Trabajo, así que dedico **1 hora diaria** a este proyecto. **Desde 2026-12-10 tengo un trabajo nuevo y menos tiempo** → sesiones cortas (~30 min) que terminen con algo visible.
- Nivel: sé lo básico de programación. No conozco HTML ni JavaScript.
- Uso **Windows**. Mi proyecto está en `R:\PROYECTOS_SISTEMAS\ticket-triage-nlp`.
- Repositorio: https://github.com/JohnRiv3ra/ticket-triage-nlp
- Objetivo: **aprender** y tener un proyecto sólido para mi GitHub y LinkedIn.

## Cómo debes trabajar conmigo (importante)
- Responde siempre **en español**.
- Eres mi **tutor**, no quien hace el trabajo: explícame cada concepto y deja que **yo escriba el código a mano**. No crees ni edites archivos del proyecto salvo que te lo pida explícitamente.
- Avanza en **pasos pequeños**. Si un concepto es nuevo, explica primero el "para qué" y cómo se conecta con el proyecto final.
- Cuando algo en un comando sea un valor que yo debo reemplazar (usuario, ruta, etc.), **dímelo explícitamente**. Ya me confundí poniendo `TU_USUARIO` y paréntesis literales.
- Cuando tenga un error, ayúdame a **leer e interpretar el mensaje** antes de darme la solución.
- Cada sesión debe terminar con algo funcionando y un `git add → commit → push`.
- Uso la terminal integrada de VS Code (en el proyecto).
- **Recuérdame siempre** ejecutar `pip freeze > requirements.txt` después de cada `pip install` (y revisar que la terminal muestre `(.venv)` antes de trabajar; si no, `.venv\Scripts\Activate.ps1`).

## El proyecto
Sistema que clasifica y prioriza automáticamente tickets de soporte técnico con PLN.
Flujo final: el usuario escribe su problema → el modelo predice **categoría** y **prioridad** → se guarda y se muestra en un panel. Extra: sugerir artículos similares (similitud de coseno).

### Stack decidido
| Capa | Tecnología |
|---|---|
| Modelo | Python + scikit-learn (TF-IDF + Regresión Logística / SVM) |
| API | FastAPI (el modelo se carga dentro de la API como `.pkl`) |
| Base de datos | SQLite al inicio, PostgreSQL al final (SQLAlchemy) |
| Frontend | Primero HTML + CSS + JavaScript, después React |
| Extras opcionales | BETO/DistilBERT para comparar, despliegue en línea |

### Notas a tener presentes
- Muchos datasets de tickets en Kaggle están en inglés; el de "Customer Support on Twitter" no trae etiquetas de categoría ni prioridad. Hay que decidir idioma y dataset en la Fase 2.
- Predecir prioridad es más difícil que categoría; es normal que salga con menor precisión.
- **Idioma decidido (2026-10-30): empezar en inglés**, un solo idioma, hasta tener el primer modelo con métricas. Motivo: hay más datasets etiquetados con categoría y prioridad. Si al revisar datasets aparece uno bueno en español, se puede reconsiderar.
- Escribir el entrenamiento como una **receta reutilizable** (p. ej. `entrenar(ruta_csv)`): mismo código, distinto dataset → distinto modelo.

### 💡 Idea futura: sistema bilingüe (ES + EN) — para mejorar el GitHub
Cuando el modelo en inglés funcione, agregar español y **comparar con métricas**:
- **A. Un modelo mezclado:** entrenar una vez con ES + EN juntos (TF-IDF trata `"impresora"` y `"printer"` como palabras distintas). Riesgo: si un idioma domina, el otro se aprende mal.
- **B. Dos modelos + "portero":** detectar el idioma (o que el usuario lo elija en el formulario) y enviar el ticket al modelo de ese idioma.
- **C. Traducir todo a un idioma** (descartada por ahora: depende de un traductor externo).
- Condición obligatoria: **mismas etiquetas** en ambos datasets → hacer un **mapeo** (diccionario) de etiquetas.
- Resultado para el README: "probé un modelo mezclado contra dos modelos separados y estos fueron los resultados".

### 📌 Pendiente para la Fase 6 (pulido) — recordármelo
- **Sacar `CLAUDE.md` del repo público** (decidido 2026-11-02 dejarlo para el final): agregar `CLAUDE.md` al `.gitignore` → `git rm --cached CLAUDE.md` (**con** `--cached`, para no borrarlo del disco) → commit y push. Las versiones viejas quedan en el historial (aceptado).
- Escribir en el README una sección corta **"Qué aprendí construyendo este proyecto"** con lo mejor de la bitácora (versión pulida para reclutadores).
- Mencionar en el README que el dataset es sintético, su licencia CC-BY-NC-4.0 y cómo descargarlo.
- **Elegir la base de datos final: PostgreSQL o SQL Server** (pregunta del 2026-11-11). PostgreSQL es más fácil de desplegar gratis; SQL Server es muy usado en bancos y empresas grandes de Guayaquil. Con SQLAlchemy el cambio es sobre todo la línea del `create_engine`.
- Extra opcional: comparar contra **DistilBERT/BETO entrenado en Google Colab (GPU)** y traer el `.pkl`/modelo con la misma versión de librerías.

## Hoja de ruta (aprox. 5 meses a 1 h/día)
| Fase | Duración | Contenido | Estado |
|---|---|---|---|
| 0. Entorno | 1 semana | Python, VS Code, Git, GitHub | ✅ Completada |
| 1. Python | 3 semanas | Variables, funciones, listas, diccionarios, archivos | ✅ Completada (7 sesiones, 2026-10-25 → 2026-10-30) |
| 2. El modelo | 4 semanas | pandas, limpieza de texto, TF-IDF, métricas (accuracy, F1, matriz de confusión) | ✅ Completada (19 sesiones, 2026-10-30 → 2026-11-09) |
| 3. API | 3 semanas | FastAPI, endpoints, SQLite | ✅ Completada (12 sesiones, 2026-11-10 → 2026-12-08) |
| 4. Web básica | 4 semanas | HTML, CSS, JavaScript | 🚧 En curso (desde 2026-12-10) |
| 5. React | 4 semanas | Componentes, estado, llamadas a la API | ⏳ |
| 6. Pulido | 2–3 semanas | README, despliegue, extras | ⏳ |

## Bitácora de progreso
- **2026-10-25 — Fase 0:** instalé Python, VS Code y Git; creé el repo (README, .gitignore Python, licencia MIT), lo cloné y hice mi primer commit y push.
- **2026-10-25 — Fase 1, sesión 1 (variables):** creé `ejercicios/01_variables.py` con un ticket de ejemplo usando `str`, `int`, `float`, `bool`, `print`, `type()` y f-strings. Funciona.
  - Me costó entender **para qué** sirven las variables; se explicó como "cajas con etiqueta" y su relación con el proyecto (la descripción del ticket, la categoría y la prioridad serán variables que luego llena el modelo).
- **2026-10-25 — Fase 1, sesión 1 (reto terminado):** agregué un segundo ticket (`descripcion2`, `categoria2`, `id_ticket2`, `prioridad2`, más `horas_abierto2` y `resuelto2`). Commit y push hechos (`859ebb2`).
  - Error que cometí: al principio olvidé crear `categoria2` y usé `{categoria}` del primer ticket. No dio error, pero mostraba un dato equivocado → lección: el programa puede "funcionar" y aun así estar mal.
  - Probé `print("Ticket " + id_ticket)` → `TypeError: can only concatenate str (not "int") to str`. Lo entendí solo (no se puede unir texto con número) y lo arreglé con `str(id_ticket)`.
  - Notas para la Fase 2: `"Hardware"` ≠ `"hardware"` (hay que normalizar etiquetas), y hay tickets ambiguos (¿hardware o software?).
  - Pendiente opcional: imprimir el ticket con f-string en vez de `+` y `str()`.
- **2026-10-26 — Fase 1, sesión 2 (condicionales):** creé `ejercicios/02_condicionales.py`. Commit y push hechos (`dac8531`).
  - Ejercicio 1: traducir la prioridad numérica a texto con `if/elif/else` y `==`. Mi `else` avisa cuando el valor es inválido (p. ej. `7`) → programación defensiva.
  - Ejercicio 2: decidir la prioridad leyendo la descripción con `in` y `or`, y guardar la decisión en la variable `prioridad`.
  - Normalización: propuse por mi cuenta normalizar la entrada; usé `descripcion = descripcion.lower()` (hay que guardar el resultado con `=`).
  - Errores que descubrí: palabras clave en MAYÚSCULAS que no coincidían con el texto, y `"caido"` ≠ `"caído"` (`.lower()` no quita tildes). Lo resolví buscando ambas formas con `or`.
  - Lección: el código puede funcionar "de casualidad" con un ejemplo y fallar con otro → probar varios casos.
  - Nota para la Fase 2: quitar tildes también es un paso de normalización; TF-IDF de scikit-learn ya convierte a minúsculas.
- **2026-10-26 — Fase 1, sesión 3 (funciones):** creé `ejercicios/03_funciones.py` con `asignar_prioridad(descripcion)`. Commit y push hechos (`7c00187`).
  - Aprendí `def`, parámetros, `return` vs `print` (`return` entrega el valor para guardarlo; `print` solo lo muestra) y que `return` sale de la función.
  - Por mi cuenta hice que la función devuelva dos valores (`return prioridad, mensaje`) → es una **tupla**; la desempaqué con `numero, mensaje = asignar_prioridad(...)`.
  - Probé 3 descripciones y descubrí un error: buscaba `"lenta"` pero el texto decía `"lento"`. Corregido.
  - Decisión: mantener la carpeta `ejercicios/`. `data/`, `notebooks/`, `models/` y `app/` se crearán cuando se necesiten (Fase 2–3).
  - Vi qué es JSON (pares `"nombre": valor`, parecido a diccionarios; formato de la API). Mi `~/.claude/settings.json` configura la barra de estado de Claude Code (`statusline.py`: % de contexto, límite de 5 h y semanal); se ve en la versión de terminal (`claude`), no en el panel de la extensión.

- **2026-10-27 — Fase 1, sesión 4 (listas y `for`):** creé `ejercicios/04_listas.py`. Commit y push hechos (`980aa46`).
  - Aprendí listas (`[ ]`, índices desde 0, `len()`, `.append()`), el bucle `for` y a anidar un `if` dentro de un `for`.
  - Clasifiqué 9 tickets con `asignar_prioridad` dentro de un `for`, y conté los tickets de cada prioridad con 4 contadores (`+= 1`) → 2 críticos, 2 altos, 2 medios, 3 bajos.
  - Errores que tuve:
    - `NameError: name 'asignar_prioridad' is not defined` → cada archivo `.py` es independiente; copié la función (más adelante se usará `import`).
    - Ejecuté líneas sueltas con Shift+Enter: `File "<stdin>", line 1` significa modo interactivo (`>>>`); se sale con `exit()`. Para correr el archivo: botón ▷ o `python ejercicios/04_listas.py`.
    - Usé `==` en vez de `=` al crear los contadores → `NameError` (con `==` Python compara una variable que todavía no existe).
    - Dejé el `if/elif` fuera del `for` (sin sangría): no dio error, pero solo contó el último ticket. Se arregla seleccionando y presionando Tab.
  - Confusión: entendí el ejercicio como "contar todos" y repetí lo mismo en cada rama. Regla: si todas las ramas de un `if` hacen lo mismo, ese código va fuera del `if`.
  - Lección clave del proyecto: `"crash"` salió como prioridad baja → las reglas a mano no escalan; por eso se necesita el modelo de la Fase 2. La función actual sirve como **clasificador basado en reglas** para comparar contra el modelo en el README.
  - Me cuesta leer los traceback: leerlos de abajo hacia arriba (la última línea es el error).

- **2026-10-30 — Fase 1, sesión 5 (diccionarios):** creé `ejercicios/05_diccionarios.py`. Commit y push hechos (`418c417`).
  - Aprendí diccionarios (`{ }`, `"clave": valor`, leer con `ticket["clave"]`, modificar y agregar claves) y la diferencia con las listas: lista = muchas cosas; diccionario = los datos de una cosa.
  - Hice una **lista de diccionarios** con 5 tickets con `"prioridad": None`, la recorrí con `for` y llené cada prioridad con `asignar_prioridad(ticket["descripcion"])`. La lista quedó cambiada: la variable del `for` es el mismo diccionario, no una copia → flujo del sistema en miniatura (entran sin prioridad, salen clasificados).
  - Tipos: escribí `"false"` (texto) en vez de `False` y `"3"` en vez de `3`; se ven parecidos pero `type()` y `== 3` muestran la diferencia. En la Fase 2, los CSV traen todo como texto → revisar tipos al limpiar.
  - Errores:
    - `KeyError: 'categoria'` → pedí una clave que no existe en ese diccionario.
    - Causa: llamé `tickets` al diccionario del ejercicio 1 (borrando la lista) y seguía usando `ticket`, que después del `for` conserva el **último** valor del bucle. Lo arreglé con un nombre propio.
    - Volví a dejar un `print` dentro del `for` por la sangría (se imprimía 5 veces).
  - `"La impresora no funciona"` salió baja → otra vez las reglas a mano se quedan cortas.
  - Avance: voy más rápido que el plan (5 sesiones en 6 días). Faltan ~2 sesiones de Fase 1: archivos y un repaso integrador.

- **2026-10-30 — Fase 1, sesión 6 (archivos):** creé `ejercicios/06_archivos.py`. Commit y push hechos (`91e9531`).
  - Entendí que las variables viven en la RAM y se pierden al cerrar el programa; para que sobrevivan hay que guardarlas en el disco.
  - Texto: `with open(...)`, modos `"w"` (borra y escribe), `"r"` (lee), `"a"` (agrega al final; al ejecutar 2 veces se duplicaron las líneas) y `encoding="utf-8"` para tildes. `"\n"` = salto de línea.
  - `FileNotFoundError: No such file or directory` → el modo `"r"` no crea archivos; lo interpreté solo.
  - JSON: `import json`, `json.dump(lista, archivo, indent=4, ensure_ascii=False)` para guardar y `json.load(archivo)` para cargar. `None` se guarda como `null`.
  - Error de lógica: clasifiqué los tickets cargados pero no volví a guardarlos → el archivo seguía con `null` (como editar en Word sin guardar). Lo arreglé con un segundo `json.dump` después del `for`.
  - Prueba de fuego: un archivo aparte que solo carga `tickets.json` mostró las prioridades → los datos sobrevivieron. Igual que en el proyecto: un programa entrena y guarda el modelo, y la API lo carga.
  - Los archivos se crean en la carpeta desde donde se ejecuta (raíz del proyecto): `tickets.json` y `tickets.txt` quedaron en la raíz.
  - Pendiente: `ejercicios/06_prueba` (sin `.py`) se subió por error; quiero borrarlo.
  - Para ver el contexto usado: `/context` en el chat, o la barra de estado ejecutando `claude` en la terminal.

- **2026-10-30 — Fase 1, sesión 7 (repaso integrador) → ✅ Fase 1 completada.** Commit y push hechos (`d49efaa`).
  - `import` de módulo propio: moví `asignar_prioridad` a `ejercicios/clasificador.py` (una sola copia) y la importo con `from clasificador import asignar_prioridad` (sin `.py`).
    - `ModuleNotFoundError: No module named 'clasificador'` → había llamado al archivo `07_clasificador.py`; un módulo importable no puede empezar con número.
    - Al importar, Python crea `__pycache__/` (ya excluido por `.gitignore`).
    - Por error escribí una versión distinta de la función (devolvía texto); la reemplacé por la real.
  - `input()`: el programa espera a que escriba y presione Enter; siempre devuelve **str**. Ctrl+C detiene un programa.
  - Las tuplas también se leen por posición (`resultado[0]`), pero llamar la función dos veces duplica el trabajo → mejor desempacar una vez.
  - `07_repaso.py`: carga `tickets.json` → clasifica → cuenta por prioridad → guarda `tickets_clasificados.json` (archivo nuevo, sin sobrescribir la entrada) → resumen. Es el flujo del sistema final en pequeño.
  - Error clave: olvidé `encoding="utf-8"` al abrir → "caído" llegó corrupto y se clasificó como baja, **sin dar error**. Lo descubrí comparando los números con lo esperado y con un `print` de depuración dentro del `for`.
  - Hábitos: avanzar paso a paso ejecutando en cada paso; `print` temporales para investigar y luego borrarlos.

- **2026-10-30 — Fase 2, sesión 1 (entorno para el modelo).** Commit y push hechos (`816d76d`).
  - Entorno virtual: `python -m venv .venv` y activarlo con `.venv\Scripts\Activate.ps1` → aparece `(.venv)`. Cada proyecto tiene su propio Python y sus librerías. `.venv` ya está en `.gitignore` (no se sube).
  - `pip install pandas` → pandas 3.1.0 (trae dependencias como `numpy`). El `ModuleNotFoundError` desapareció.
  - `pip freeze > requirements.txt`: la "lista de compras" del proyecto (`nombre==versión`); quien clone el repo usa `pip install -r requirements.txt`. `>` sobrescribe, como el modo `"w"`.
  - Pregunté qué significa "crash": un programa que se cierra de golpe por un error no manejado. En `04_listas.py` es solo texto de un ticket.
  - Decisión: **un solo idioma (inglés) primero**; el sistema bilingüe queda como idea futura (ver sección "Idea futura").

- **2026-10-30 — Fase 2, sesión 2 (dataset y primer contacto con pandas).** Commit y push hechos (`98d2091`).
  - Dataset elegido: **`Tobi-Bueck/customer-support-tickets`** (Hugging Face), archivo `aa_dataset-tickets-multi-lang-5-2-50-version.csv` → guardado como `data/tickets_raw.csv` ("raw" = original, no se toca).
    - Etiquetas: `queue` (10 categorías) y `priority` (high / medium / low). Texto: `subject` + `body`. También trae `type` (Incident, Request, Problem, Change).
    - Probablemente **sintético** (generado con IA) y licencia **CC-BY-NC-4.0** (citar al autor, sin uso comercial) → decirlo en el README.
  - `data/` agregado al `.gitignore`: los datos no se suben; en el README se explicará cómo descargarlos.
  - Script `modelo/01_explorar.py`: `import pandas as pd`, `pd.read_csv()`, `df.shape`, `df.columns`, `df.head(10)` y `df["columna"].value_counts()` (= mis 4 contadores en una línea). `shape`/`columns` sin paréntesis (datos), `head()` con paréntesis (acción).
  - Hallazgos: **28.587 tickets** (16 columnas): **16.338 en inglés**, 12.249 en alemán. Categorías **muy desbalanceadas** (Technical Support 8.362 vs. General Inquiry 405) → mirar **F1 por clase**, no solo accuracy. Prioridad: `low` tiene la mitad que las otras. `subject` vacío en 3.838 tickets; `body` siempre lleno → el modelo leerá sobre todo `body` (más palabras = más pistas).
  - Revisión de viabilidad (inglés): 0 `body` duplicados, mediana de 55 palabras por ticket y la prioridad se relaciona con la categoría con sentido (Service Outages → 70 % high) → las etiquetas no son aleatorias.
  - `NaN` = "no hay dato" (como `None`). `...` en la tabla = pandas esconde columnas. `Kl�rung` = la terminal muestra mal la letra; el archivo está bien.
  - Errores:
    - Creé la carpeta como `models/` y ejecuté `modelo/...` → `[Errno 2] No such file or directory`. Renombrada a `modelo/` (código); `models/` queda reservada para los `.pkl`.
    - La ruta del error mostraba `...\Python311\python.exe` → el **`.venv` no estaba activo** (pandas no se habría encontrado). Lección: leer **todo** el mensaje, no solo la última línea.
    - Conté `priority` dos veces y faltó `queue`; puse un `#print(...)` nuevo en vez de comentar la línea original. `Ctrl + }` comenta/descomenta.
  - Aparte: subí la limpieza de `07_repaso.py` (`e58638c`).

- **2026-10-30 — Fase 2, sesión 3 (filtrar inglés y guardar CSV limpio).** Script `modelo/02_filtrar.py`.
  - **Máscara booleana:** `df["language"] == "en"` compara todas las filas a la vez → columna de `True`/`False` (`dtype: bool`); `df[mascara]` deja solo las filas `True`. Equivale a un `for` + `if` + `.append()` en una línea.
  - **Elegir varias columnas:** `df[["subject", "body", "queue", "priority"]]` → corchete de afuera = "elige de la tabla", de adentro = la **lista** de nombres.
  - Transformación: `(28587, 16)` → filtro de filas → `(16338, 16)` → filtro de columnas → `(16338, 4)`. 16.338 coincide con `value_counts()` → el filtro está bien.
  - `df_en.to_csv("data/tickets_en.csv", index=False)` (como `json.dump`) + prueba de fuego cargándolo de nuevo. Probé quitar `index=False` → aparece una columna extra con los números de fila (el **índice**).
  - **`_raw` = "crudo"** (ingredientes sin cocinar): el original nunca se modifica; la receta (`02_filtrar.py`) crea un archivo nuevo. Si me equivoco, corrijo la receta y la vuelvo a ejecutar. `tickets_raw.csv` 26 MB → `tickets_en.csv` 7 MB.
  - Errores:
    - Creé el script dentro de `ejercicios/modelo/` por error; arrastrarlo en VS Code no funcionó. Lo moví con `Move-Item origen destino` y borré la carpeta con `Remove-Item`. Lección: si el explorador confunde, `ls` en la terminal dice la verdad.
    - Escribí `columnas = df_en[[...]]` (la tabla ya recortada) y luego `df_en[columnas]` → `TypeError: Boolean array expected for the condition, not object`: pandas creyó que era una máscara. Arreglo: `columnas` debe ser solo la lista de nombres. Una línea sin `=` (`df_en[columnas]`) no guarda nada.
    - Los traceback de pandas muestran archivos internos (`generic.py`); lo importante es la última línea y la línea de **mi** código.

- **2026-10-30 — Fase 2, sesión 4 (columna `texto` y limpieza).** Commit y push hechos (`5735a83`). En `modelo/02_filtrar.py`.
  - Crear columna: `df_en["texto"] = df_en["subject"] + " " + df_en["body"]` (como agregar una clave a un diccionario, pero para todas las filas). El `" "` evita `"PrinterDear"`.
  - **El `NaN` contamina:** `NaN + " " + body` → `NaN`. Medí con `.isna().sum()` → **2.607** textos vacíos **sin error**. Arreglo: `.fillna("")` → **0**. Por mi cuenta también puse `fillna` en `body` (programación defensiva).
  - 2.607 ≠ 3.838 porque 3.838 era del dataset completo (EN + DE); un número depende de **sobre qué tabla** se calcula.
  - `.iloc[0]` = fila por posición (como `lista[0]`); `head()` corta los textos largos.
  - Los `\n` del dataset son **literales** (barra + `n`, no saltos de línea) → TF-IDF crearía "palabras" basura como `nI`, `nCould`. Limpieza: `.str.replace("\\n", " ", regex=False)` (`"\\"` = una barra real) y `.str.strip()` (espacios al inicio/final). `.str` aplica métodos de texto a toda la columna.
  - Verificado en todo el dataset: 0 barras, 0 espacios al inicio, 0 vacíos. Los dobles espacios no importan a TF-IDF → no toda limpieza hace falta.
  - "Dear Customer Support Team" se repite en casi todos → no ayuda a distinguir; TF-IDF le da poco peso (la "IDF").
  - Limpieza final del script: borré los `print` de investigación (máscara, `iloc`, `isna`) y dejé los `shape`. Regla: si la línea cambia/guarda datos se queda; si solo mostraba algo para investigar, se borra. No supe cuáles borrar al principio → pedir los números de línea.
  - **Me costó entender la limpieza** → pedí más práctica antes de seguir.

- **2026-10-31 — Fase 2, sesión 5 (práctica de limpieza con dataset de juguete).** Commit y push hechos (`34be343`). Archivo `ejercicios/08_limpieza.py`.
  - `pd.DataFrame(lista_de_diccionarios)`: cada diccionario → fila, cada clave → columna. `None` → `NaN`.
  - Con 6–8 tickets **vi cada paso** en vez de solo números.
  - Etiquetas: `value_counts()` mostró 5 categorías en vez de 3 (`"Hardware"`, `"hardware "`, `"Access"`…). Arreglo **encadenando**: `.str.lower().str.strip()` (se lee de izquierda a derecha). El espacio de `"hardware "` es **invisible** en la tabla.
  - Índice tras filtrar: `0, 1, 2, 4, 5` (las filas conservan su etiqueta) → `.iloc` usa la **posición**, no el índice.
  - Vi las filas 1 y 5 con `texto` = `NaN` sin `fillna`; con `fillna("")` quedaba `" I cannot log in"`. **Truco de los corchetes** `print("[" + texto + "]")` para ver espacios invisibles. Mi predicción falló (creía que no habría espacio) → las predicciones sirven para descubrir.
  - `.strip()` solo quita espacios de los **bordes**, no del medio (no importa para TF-IDF).
  - **Duplicados:** `df.duplicated()` (máscara; marca solo las copias, no el original), `.sum()` para contarlos y `df = df.drop_duplicates()`. Un "casi gemelo" (`"access "` vs `"Access"`) **no** se detecta si se quitan duplicados antes de normalizar → `value_counts()` mostraba `access` dos veces (pista del espacio invisible).
  - `shape` de una columna = `(7,)` (una dimensión); de una tabla = `(filas, columnas)`.
  - Errores (ninguno dio mensaje de error):
    - Volví a crear `df_en = df[mascara]` después de agregar `texto` → la columna desaparecía (como en la sesión 5).
    - Limpié `df["categoria"]` **después** de copiar `df_en` → la copia seguía sucia.
    - Usé `regex=True` → `"\\n"` se interpreta como salto de línea real y no reemplaza nada.
    - Al copiar de `02_filtrar.py` hay que cambiar los nombres de columnas (si no, `KeyError`).
  - **Gran lección: el orden de la receta importa** → normalizar → quitar duplicados → filtrar → unir con `fillna` → limpiar texto. Medir (`value_counts`, `shape`, `.sum()`) y mirar (tabla, corchetes) en cada paso.
  - Pendiente: `modelo/02_filtrar.py` no quita duplicados (el dataset real tiene 0, pero se podría agregar por buena práctica).

- **2026-11-02 — Fase 2, sesión 6 (TF-IDF con textos de juguete).** Commit y push hechos (`c3ea114`). Archivo `ejercicios/09_tfidf.py`.
  - `pip install scikit-learn` → **1.9.1** (trae `scipy` y `joblib`; `joblib` servirá para guardar el modelo `.pkl`) + `pip freeze > requirements.txt`. Se instala como `scikit-learn`, se importa como `sklearn`.
  - Para qué: el modelo es una calculadora y no sabe leer → TF-IDF traduce cada texto a una **fila de números**. Analogía: hoja de cuadros (columnas = palabras del vocabulario, filas = tickets, número = importancia; 0 = no aparece).
  - **TF** = cuántas veces está la palabra en el ticket; **IDF** = qué tan rara es en todos los tickets (las comunes pesan poco).
  - Código: `from sklearn.feature_extraction.text import TfidfVectorizer`; `vectorizador = TfidfVectorizer()` (traductor vacío); `matriz = vectorizador.fit_transform(textos)` (**fit** = aprende el vocabulario, **transform** = llena los números); `get_feature_names_out()` (vocabulario); `matriz.shape` → `(4, 11)`. Para verla: `pd.DataFrame(matriz.toarray(), columns=...).round(2)`.
  - Vocabulario: en **minúsculas**, orden **alfabético**, sin repetidas, e **ignora palabras de 1 letra** (`"I"`).
  - Los números de una fila son relativos entre sí ("pastel" del mismo tamaño por ticket): `password` vale 0.53 en un ticket y 0.49 en otro.
  - Experimento: agregué `"The printer is broken again"` → en la fila 1 `broken` bajó (0.59 → 0.54, ahora está en 2 tickets) y `my` **subió** (0.47 → 0.54) sin cambiar su ticket → el peso depende de **todos** los tickets juntos (por eso es `fit`). `shape` → `(5, 12)` por `again`.
  - Me costó entender el código al principio → se explicó línea por línea con la analogía antes de seguir. Lo que dice la ejecución vale más que una tabla copiada a mano (el tutor copió mal un número).
  - Error: creé el archivo en `ejercicios/ejercicios/` (otra vez carpeta anidada) → `Move-Item` + `Remove-Item`. Truco: hacer clic en la carpeta correcta antes de crear el archivo.

- **2026-11-02 — Fase 2, sesión 7 (TF-IDF real + entrenamiento/prueba).** Commit y push hechos (`f5a7a4a`). Archivo `modelo/03_entrenar.py`.
  - TF-IDF con todos los tickets en inglés: `(16338, 5073)` → vocabulario de solo **5.073 palabras** (pocas para 16 mil textos; probablemente porque el dataset es sintético → dato para el README). La matriz es **dispersa** (guarda solo los no-ceros); no usar `toarray()` con datos reales (~83 millones de casillas).
  - **`X`** = lo que el modelo lee (`df["texto"]`); **`y`** = lo que adivina (`df["queue"]` = categoría; `priority` vendrá después). `queue` ("cola") es como el dataset llama a la categoría.
  - `train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)` → devuelve 4 cosas (desempacar en orden: `X_train, X_test, y_train, y_test`). `random_state` = azar repetible; `stratify=y` = misma proporción de categorías en ambos lados (clave por el desbalance).
  - Resultado: `(13070,)` entrenamiento y `(3268,)` prueba. Predije 3.276: el razonamiento estaba bien, pero me equivoqué en la cuenta (16338 × 0.2 = 3267.6 → se redondea hacia arriba a 3.268). Una sola columna → `shape` de una dimensión.
  - **Fuga de datos (data leakage):** hacer el `fit` con todos los tickets deja que el modelo "vea el examen" → métricas infladas **sin error**. Correcto: `fit_transform(X_train)` y solo `transform(X_test)` → `(13070, 4911)` y `(3268, 4911)`. Las 162 palabras que faltan solo aparecen en prueba. Mismas columnas en ambos lados (obligatorio). En la API también se usará solo `transform`.
  - Errores:
    - `FileNotFoundError` por escribir `data/tickets.csv` en vez de `tickets_en.csv`. Esta vez la ruta del error mostraba `.venv` → entorno activo ✔️.
    - `NameError: name 'X' is not defined` → usé `X` y `y` sin crearlos antes.
    - Escribí `y = df["texto"]` (copiando la línea de `X`) → la "respuesta" era la misma pregunta. Me confundió que la categoría se llame `queue` y no `categoria`.
    - `print(matriz.shape)` quedó fuera del comentario `""" """` → `NameError`, porque `matriz` se creaba dentro del comentario.
  - Idea: entrenar en **Google Colab** y traer el `.pkl` con `joblib` se puede (ojo: misma versión de scikit-learn). Para TF-IDF + LR no hace falta (entrena en segundos aquí); tiene sentido para **BETO/DistilBERT** (GPU) en la Fase 6. A los reclutadores les importa la reproducibilidad y el criterio para elegir la herramienta, no Colab por sí solo.

- **2026-11-03 — Fase 2, sesión 8 (primer modelo: Regresión Logística para la categoría).** Commit y push hechos (`f4c7b4d`). En `modelo/03_entrenar.py`.
  - `LogisticRegression(max_iter=1000)` = el "estudiante" vacío; `modelo.fit(X_train_tfidf, y_train)` estudia (recibe preguntas **y** respuestas); `modelo.predict(X_test_tfidf)` hace el examen (solo preguntas). `max_iter` = vueltas de estudio máximas.
  - **Accuracy** = aciertos / total (`accuracy_score(y_test, predicciones)`, primero las correctas). Primer resultado: **0.47**.
  - **Línea base** = el "modelo flojo" que siempre responde la categoría más común: Technical Support = **29 %** de los tickets en inglés. El tutor dijo primero 51 % por usar el conteo del dataset completo (EN + DE) → otra vez: un número depende de sobre qué tabla se calcula. 47 % > 29 % → el modelo sí aprendió, pero todavía es bajo.
  - Predije "más del 60 %" porque los 10 primeros tickets dieron 6/10 → con 3.268 salió 47 %. Una muestra pequeña engaña.
  - **`classification_report`** (nota por categoría): `support` = cuántos hay en el examen; **precision** = cuando dice X, ¿acierta?; **recall** = de los X reales, ¿cuántos encontró?; **F1** = combina ambas. `macro avg` = todas las categorías valen igual (el número honesto para el README); `weighted avg` = pesan las grandes.
  - Hallazgos: General Inquiry precision 1.00 pero recall 0.02 (encontró 1 de 47); todas las categorías pequeñas con recall muy bajo. Technical Support recall 0.73 / precision 0.45 → el modelo la usa "por si acaso". Billing es la mejor (F1 0.76: vocabulario propio como *invoice*, *refund*). Customer Service, IT Support y Product Support entre las peores → hipótesis: se confunden entre sí (falta comprobarlo con la matriz de confusión).
  - Experimento **`class_weight="balanced"`** (los errores en categorías pequeñas cuentan más). Predije: recall de GI sube ✅, precision de GI baja ✅, accuracy sube ❌. Resultado: accuracy 0.47 → **0.43**, macro F1 0.37 → **0.42**, ninguna categoría con F1 < 0.25 (antes 4). La accuracy bajó porque Technical Support perdió ~350 aciertos (recall 0.73 → 0.36) y la accuracy cuenta tickets, no categorías.
  - **Trade-off precision/recall:** si el modelo se "atreve" más con una categoría, encuentra más pero se equivoca más al usarla.
  - **Decisión: me quedo con `class_weight="balanced"`** (mejor macro F1; más justo con categorías como Human Resources). Para el README: "subí el macro F1 de 0.37 a 0.42 a cambio de 4 puntos de accuracy, y por qué".

- **2026-11-04 — Fase 2, sesión 9 (matriz de confusión).** Commit y push hechos (`7a49af2`). En `modelo/03_entrenar.py`.
  - Para qué: el `classification_report` da la **nota** de cada categoría; la matriz dice **con quién** se confunde.
  - Código: `confusion_matrix(y_test, predicciones, labels=modelo.classes_)` (primero las correctas, como en `accuracy_score`) → `pd.DataFrame(matriz, index=modelo.classes_, columns=modelo.classes_)` para ponerle nombres. `modelo.classes_` = las categorías que aprendió, en orden alfabético.
  - Leerla: **filas = lo que era de verdad**, **columnas = lo que dijo el modelo**, **diagonal = aciertos**, fuera de la diagonal = errores.
  - `[10 rows x 10 columns]` no era un error: pandas escondió columnas. Arreglo arriba del script: `pd.set_option("display.max_columns", None)` y `pd.set_option("display.width", None)` (configuración → antes de cualquier `print`).
  - La tabla "cuadra": la suma de la fila Billing = 319 = su `support`. **Recall = diagonal ÷ total de la fila** (232/319 = 0.73); **precision = diagonal ÷ total de la columna** (232/297 = 0.78) → el `classification_report` sale de esta tabla.
  - Predicciones: fila más limpia **Billing** ✅ (limpia en fila y en columna; Service Outages tiene más recall pero su columna recibe muchos ajenos). Par más confundido **General Inquiry ↔ Human Resources** ❌ (3 y 0) → dos categorías pequeñas no tienen por qué parecerse; importa si usan las **mismas palabras**.
  - **Hipótesis de la sesión 8 confirmada:** Technical, IT, Product Support y Customer Service forman un "grupo de confusión". Mayores errores: Technical → IT **156**, Technical → Product **125**, Product → Technical **119**, Technical → Customer Service **91**.
  - Technical ↔ Product es casi simétrico (125 / 119) → vocabulario casi igual; como el dataset es sintético, las etiquetas podrían ser ambiguas incluso para un humano (límite del modelo; dato para el README). Technical → IT (156) vs. IT → Technical (65) no es simétrico, en parte porque Technical es mucho más grande.
  - Fue un día difícil (se cayeron dos oportunidades de trabajo) y me costó concentrarme; hice la sesión por disciplina y dejé el mini-ejercicio para la próxima. Voy a releer esta sesión con calma.

- **2026-11-04 — Fase 2, sesión 10 (repaso de la matriz + bigramas).** Commit y push hechos (`a201c0c`). En `modelo/03_entrenar.py`.
  - Volví con ánimo. Pregunté qué puestos buscar: lo más alcanzable hoy es **Soporte / Help Desk** (conozco el problema que resuelve mi proyecto) y **Data Analyst junior** (en paralelo); **QA** como puerta a desarrollo; **Backend junior** después de la Fase 3; **trainee de ML/IA** como meta de mediano plazo. No hace falta terminar el proyecto para postular. Pendiente: decirle al tutor mi país y mi trabajo actual para afinar las recomendaciones y el LinkedIn.
  - Mini-ejercicio de la columna `General Inquiry`: la mayoría de los errores vienen de **Technical Support** (39) ✅, porque es la más grande y tiene más tickets para "regalar". Calculé la **precision a mano**: 28 ÷ 170 = **0.16** ✅ (igual al reporte).
  - Me confundí: dije que GI se predice mucho "porque tiene más tickets", pero es la que tiene **menos**. La causa real es **`class_weight="balanced"`**: cada ticket de GI pesa ~7 y uno de Technical ~0.35 → fallar un GI "duele" ~20 veces más → el modelo **se atreve** a decir GI cuando duda (recall 0.02 → 0.60, precision 0.16).
  - **Bigramas:** `TfidfVectorizer(ngram_range=(1, 2))` = palabras sueltas (unigramas) **más pares** de palabras (bigramas), como `"password reset"`. Un par dice más que cada palabra por separado.
  - Predije que el vocabulario sería "el doble, ~10 mil" ❌ → salió **4.911 → 81.602** (×16): cada palabra va seguida de muchas palabras distintas, así que los pares crecen multiplicando, no sumando (~76.700 bigramas).
  - No predije la dirección del macro F1 ("no me acuerdo") → lección: aunque no recuerde el número, **apostar por una dirección** (sube / baja / igual).
  - Resultado: accuracy 0.43 → **0.53**, **macro F1 0.42 → 0.55**. **Sin trade-off** (subieron ambas). Las 4 del grupo de confusión mejoraron (Technical 0.44 → 0.56, IT 0.36 → 0.46, Product 0.36 → 0.48, Customer Service 0.38 → 0.46), pero siguen entre las más bajas. GI: precision 0.16 → 0.48; HR: F1 0.32 → 0.59.
  - Matriz, fila Technical: predije que bajarían los tres cruces ✅ → IT 156 → 127, Product 125 → 119, Customer Service 91 → 86; aciertos de Technical **341 → 491** (+150). Gran parte vino de la columna GI (39 → 9): los bigramas le quitaron la costumbre de decir GI "por si acaso".
  - **Technical ↔ Product casi no mejoró** (125 → 119) y Product → Technical **subió** (119 → 132): sigue siendo el par más confundido → refuerza la idea de que en este dataset (sintético) comparten casi el mismo vocabulario; el límite podría estar **en los datos**, no en el modelo.
  - Lección: una métrica general (macro F1) puede esconder un problema concreto que solo se ve en la matriz.
  - Frase para el README: "La matriz de confusión mostró que 4 categorías de soporte se confundían entre sí. Agregué bigramas (`ngram_range=(1, 2)`) para capturar frases como 'password reset', y el macro F1 subió de 0.42 a 0.55." → orden **diagnóstico → hipótesis → cambio → medición**.

- **2026-11-04 — Fase 2, sesión 11 (stop words).** Commit y push hechos (`4d56943`). En `modelo/03_entrenar.py`.
  - Le dije al tutor que soy de **Durán, Ecuador** (junto a Guayaquil). Dónde buscar: LinkedIn, Multitrabajos, Computrabajo y **pasantías preprofesionales** de la universidad. Empresas de Guayaquil (bancos, retail, telecom, puertos, logística) tienen mesa de ayuda y datos; remoto depende del inglés. Como en Ecuador los tickets llegan **en español**, el **sistema bilingüe** gana valor para reclutadores locales. Pendiente: decirle mi trabajo actual y mi nivel de inglés.
  - **Stop words** = palabras que aparecen en casi todo y no dicen de qué trata el ticket (`the`, `is`, `my`, `not`…). `TfidfVectorizer(ngram_range=(1, 2), stop_words="english")` las borra antes de armar el vocabulario (varias opciones separadas por **coma**). Regla del experimento: **un cambio a la vez**.
  - Duda previa: podía empeorar, porque al borrar `not` desaparece el par `"not working"`, y la IDF ya le baja el peso a las palabras comunes.
  - Predicciones: macro F1 sube ✅; columnas bajan ❌ → **subieron** de 81.602 a **93.859**. Al borrar las palabras vacías, las palabras con significado **quedan pegadas** y forman pares nuevos y más variados (`"my printer is broken"` → `"printer broken"`). Las palabras sueltas bajaron (~300), pero los pares nuevos fueron muchos más.
  - Resultado: accuracy 0.53 → **0.56**, **macro F1 0.55 → 0.58**. General Inquiry F1 0.55 → 0.67; Billing 0.76 → 0.79.
  - **Advertencia:** una mejora pequeña (+3) puede deberse en parte al sorteo de `train_test_split` (otro examen podría dar 0.57 o 0.59). Para medirlo mejor existe la **validación cruzada** (más adelante). +3 alcanza para quedarnos con el cambio.
  - **Decisión: me quedo con `stop_words="english"`.**
  - Resumen de experimentos (para el README):

    | Versión | Accuracy | Macro F1 |
    |---|---|---|
    | LR básica | 0.47 | 0.37 |
    | + `class_weight="balanced"` | 0.43 | 0.42 |
    | + bigramas `ngram_range=(1, 2)` | 0.53 | 0.55 |
    | + `stop_words="english"` | 0.56 | **0.58** |

- **2026-11-05 — Fase 2, sesión 12 (SVM con `LinearSVC`).** Commit y push hechos (`d9e47d9`). En `modelo/03_entrenar.py`.
  - Revisión del proyecto: todo commiteado y sincronizado; `data/` y `.venv` ignorados; sin fuga de datos; `06_prueba` ya no está en el repo (pendiente resuelto). Para la Fase 6: mover `tickets.json`, `tickets.txt` y `tickets_clasificados.json` de la raíz a `ejercicios/`, y completar el README.
  - Hasta ahora cambiaba el **traductor** (TF-IDF); hoy cambié el **estudiante**. **SVM** (máquina de vectores de soporte) dibuja **fronteras** entre categorías buscando la "calle" más ancha posible; la LR calcula **probabilidades**. El SVM lineal funciona muy bien con texto y muchas columnas.
  - `from sklearn.svm import LinearSVC` → `modelo = LinearSVC(class_weight="balanced")`.
  - No escribí predicciones. Las columnas no cambian (93.859) porque no toqué el traductor.
  - Resultado: accuracy 0.56 → **0.72**, macro F1 0.58 → **0.73**; ninguna categoría bajo 0.66. Matriz: Technical → IT 127 → **60**, Technical → Product 119 → **80**, Product → Technical 132 → **102**; aciertos de Technical 491 → **700**. Product ↔ Technical sigue siendo el par más confundido.
  - Un salto tan grande → **desconfiar y revisar**: mismo examen (`random_state=42`), mismas columnas, `fit` solo en train → comparación limpia.

- **2026-11-05 — Fase 2, sesión 13 (la perilla `C` y la prueba justa).** Commit y push hechos (`875ff5c`).
  - **`C`** = cuánto detalle memoriza el estudiante. Muy baja → solo ideas generales (**subajuste**, *underfitting*). Muy alta → memoriza hasta las casualidades y falla con tickets nuevos (**sobreajuste**, *overfitting*). No hay un valor universal: se prueba. `C=1` no significa lo mismo en LR y en SVM.
  - Comenté la línea del SVM con `#` (`Ctrl + }`) para poder volver a ella, y probé `LogisticRegression(max_iter=1000, class_weight="balanced", C=10)`.
  - Predicciones: sube ✅ (**0.58 → 0.72**, +14 solo por la perilla); "pasa al SVM" ❌ (0.72 vs. 0.73).
  - Conclusión: casi toda la ventaja del SVM venía de la perilla mal puesta en la LR. **1 punto = empate técnico** (puede ser el sorteo del examen).
  - **Hiperparámetro** = ajuste que yo elijo antes de entrenar y que el modelo no aprende (`C`, `ngram_range`, `stop_words`, `class_weight`). Puede importar tanto como el algoritmo → comparar modelos con valores por defecto **no es justo**.
  - **Decisión: Regresión Logística con `C=10`**, porque da **probabilidades** ("Billing, 85 % seguro") → en el panel, los tickets dudosos pueden ir a **revisión humana**.

- **2026-11-05 — Fase 2, sesión 14 (probar el modelo con tickets nuevos).** Commit y push hechos (`105b675`).
  - Es lo que hará la API: `nuevo = ["texto"]` (siempre una **lista**, aunque sea un ticket) → `vectorizador.transform(nuevo)` (solo `transform`, **nunca `fit`**) → `modelo.predict(...)`.
  - `modelo.predict_proba(...)` → una probabilidad por categoría (suman 1). `pd.DataFrame(probabilidades, columns=modelo.classes_).T.round(2)`: **`.T` voltea la tabla** (filas ↔ columnas); el `0` de arriba es el número del ticket.
  - Ticket corto *"My invoice shows a double charge and I need a refund"*: predije IT Support al 90 % ❌ → **Billing con 44 %**. No es tan bajo: el azar daría 10 % y el segundo puesto sacó 15 %.
  - Con dos tickets en la lista (separados por **coma**; si falta la coma, Python une los textos sin error):
    - Billing largo, estilo dataset (*"Dear Customer Support Team, …"*): predije más de 44 % ✅ → **96 %**.
    - Ambiguo (software que se cierra tras una actualización): predije Technical vs. Product ✅ a medias → **Technical 46 %**, **IT 22 %**, Product 16 % (*installing*, *restarted*, *reinstalled* suenan a IT; coincide con el cruce Technical → IT de la matriz).
  - **Cambio de distribución** (*distribution shift*): el modelo aprendió el **estilo** del dataset; tickets reales cortos y desordenados podrían rendir peor que en el examen → mencionarlo en el README y en entrevistas.
  - Con un umbral "< 50 % → revisión humana", el ticket claro se clasifica solo y el ambiguo va a una persona. El **umbral** hay que elegirlo mirando datos.
  - Frases para el README: "LinearSVC parecía 15 puntos mejor, pero al ajustar `C` de la LR la diferencia bajó a 1 punto: comparar modelos con valores por defecto puede engañar." / "96 % de confianza en un ticket claro y 46 % en uno ambiguo → los dudosos van a revisión humana."
  - Tabla de experimentos actualizada:

    | Versión | Accuracy | Macro F1 |
    |---|---|---|
    | LR básica | 0.47 | 0.37 |
    | + `class_weight="balanced"` | 0.43 | 0.42 |
    | + bigramas `ngram_range=(1, 2)` | 0.53 | 0.55 |
    | + `stop_words="english"` | 0.56 | 0.58 |
    | LinearSVC (`C=1`) | 0.72 | 0.73 |
    | **LR con `C=10` (elegido)** | **0.70** | **0.72** |

- **2026-11-05 — Fase 2, sesión 15 (modelo de prioridad).** Commit y push hechos (`15109a3`). Archivo `modelo/04_prioridad.py`.
  - Copié `03_entrenar.py` y cambié solo `y = df["priority"]` (el nombre de la **columna** va en inglés, exacto como en el CSV; el nombre del **archivo** lo elijo yo). Copiar todo para cambiar una línea se siente mal → es el problema que resuelve la receta `entrenar(...)`.
  - Línea base con `y.value_counts()`: medium 6.618 (**40 %**), high 6.346 (39 %), low 3.374 (21 %).
  - Resultado (LR `C=10`, bigramas, stop words, `balanced`): accuracy **0.73**, **macro F1 0.72**. high F1 0.77, medium 0.74, **low 0.67** (la más débil: tiene la mitad de tickets, como General Inquiry).
  - Predicción "macro F1 menor que la categoría porque son 3 opciones" ❌ → quedó **igual**. Con menos opciones adivinar es **más fácil** (azar: 33 % vs. 10 %). Mejora sobre la línea base: categoría 29 % → 70 % (**+41**), prioridad 40 % → 73 % (**+33**). Lección: **no comparar métricas de problemas distintos**; comparar cada una contra **su propia línea base**.
  - Predicción "se confunden todas menos high ↔ low" ✅. Matriz: high ↔ medium **212 / 220** (la mayor), medium ↔ low 158 / 119, high ↔ low **77 / 83** (la menor). `medium` se confunde con sus dos vecinos.
  - Columnas **94.377** (no 93.859): `stratify=y` ahora usa la prioridad → el sorteo reparte distinto → otro vocabulario de entrenamiento.
  - La prioridad salió casi tan bien como la categoría, contra lo esperado: en este dataset (sintético) está muy ligada a la categoría (Service Outages → 70 % high). En una empresa real suele ser más difícil → dato honesto para el README.
  - `C=10` se eligió para la categoría; no necesariamente es el mejor para la prioridad (probarlo más adelante).
  - Ya tengo **los dos modelos** del sistema.

- **2026-11-05 — Fase 2, sesión 16 (receta `entrenar()` + guardar modelos `.pkl`).** Commit y push hechos (`51b3c89`). Archivos `modelo/05_receta.py` y `modelo/06_cargar.py`.
  - Escribí `def entrenar(ruta_csv, columna_y)`: lo que cambia entre modelos es **parámetro** (`y = df[columna_y]`, **sin comillas**: es una variable); lo fijo (sorteo, TF-IDF, LR `C=10`) va dentro; `return vectorizador, modelo` entrega la pareja entrenada. Dos scripts casi iguales → **dos líneas** de llamada (`_cat` y `_pri`).
  - Me ayudó el tutor con la segunda mitad de la función y la explicación línea por línea. Al principio llamé al vectorizador `fit_transformer` → engaña (`fit_transform` es una **acción**, no el traductor) y habría dado `NameError` en el `return`.
  - Predije "no saldrá igual, estoy seguro" ❌ → **idéntico** (categoría 0.70 / 0.72, prioridad 0.73 / 0.72): mismos datos, mismo `random_state=42`, mismas perillas. **Refactorizar** = cambiar la organización del código sin cambiar lo que hace; que den los mismos números es la prueba. La seguridad no es evidencia.
  - **Cada modelo va con su propio vectorizador** (93.859 vs. 94.377 columnas, y la columna N es otra palabra en cada uno). Mezclarlos da `ValueError` si cambia el número de columnas, o respuestas basura **sin error** si coincide. Por eso guardé cada pareja junta: `joblib.dump((vectorizador_cat, modelo_cat), "models/modelo_categoria.pkl")` (paréntesis dobles = tupla). `.pkl` = "frasco" (*pickle*).
  - `FileNotFoundError` al guardar: `open` crea archivos pero **no carpetas**; había hecho `mkdir models` con la terminal dentro de `ejercicios/`. Arreglo: `cd ..` + `Move-Item ejercicios\models models`. Lección: **mirar la ruta del prompt** antes de crear carpetas; las rutas se cuentan desde la raíz.
  - Tamaños: predije MB ✅ → categoría **10,4 MB**, prioridad **5,2 MB**. El modelo guarda un número por palabra **y por clase**: 10 × 93.859 vs. 3 × 94.377 → la diferencia (~656 mil números × 8 bytes ≈ 5,2 MB) cuadra.
  - **Prueba de fuego:** `06_cargar.py` no lee el CSV ni entrena; `joblib.load` → `transform` → `predict`. *"My invoice shows a double charge…"* → **Billing / high**. Así funcionará la API.
  - **¿Por qué nunca `fit` con tickets nuevos?** `fit` tiraría el "diccionario" de 13 mil tickets y haría uno con un solo ticket (~10 columnas) → error o basura. `fit` se hace una vez, al entrenar; después el vectorizador queda congelado en el `.pkl`. Las palabras desconocidas simplemente se ignoran.
  - Decisión: **`models/` al `.gitignore`** (los `.pkl` son reproducibles con la receta, y git guardaría ~15 MB por cada reentrenamiento para siempre). Para el despliegue (Fase 6) se decidirá cómo llevar el modelo al servidor.
  - Pendiente: comprobar con `predict_proba(...).max()` que la confianza del ticket de Billing sigue siendo 0.44 → resuelto en la sesión 17.

- **2026-11-06 — Fase 2, sesión 17 (validación cruzada).** Archivo `modelo/07_validacion.py`.
  - Pendiente resuelto: `predict_proba(...).max()` en `06_cargar.py` → **0.442**, igual que en la sesión 14 ✅ (mismos datos, `random_state` y perillas → mismo modelo; `joblib` solo guarda y devuelve). Hay que cambiar la etiqueta `"Confianza"` por `"Confianza categoría"` (estaba debajo de `Prioridad` y confundía).
  - **Validación cruzada** = 5 exámenes en vez de 1. El train se reparte en 5 grupos (*folds*); en cada ronda estudia con 4 y se examina con 1 → 5 notas → promedio + `std`.
  - **`Pipeline`** (`make_pipeline(TfidfVectorizer(...), LogisticRegression(...))`) = traductor + estudiante en un solo objeto, para que el `fit` del TF-IDF se haga **dentro de cada ronda** (si no, hay fuga de datos). `cross_val_score(receta, x_train, y_train, cv=5, scoring="f1_macro", n_jobs=-1)`. Solo con `x_train`: `x_test` queda guardado como examen final.
  - `KeyboardInterrupt` = no era un error: lo detuve con Ctrl+C porque tardaba (5 entrenamientos). Arreglo: `n_jobs=-1` (usa todos los núcleos) y un `print` de aviso antes, para que el programa cuente qué hace.
  - Resultado (categoría, `C=10`): notas `[0.678 0.672 0.691 0.670 0.676]` → **promedio 0.677, std 0.007**.
  - Predicciones: promedio mayor que 0.72 ❌ (salió menor: cada ronda estudia con ~10.456 tickets en vez de 13.070, y el 0.72 era un solo examen); notas separadas ❌ (están juntas → modelo estable).
  - **Empate técnico:** una diferencia menor o parecida a la `std` puede ser suerte → el 0.72 vs. 0.73 de LR vs. SVM era empate. El +3 de las stop words es ~4 veces la `std` → probablemente real. Si hay empate, elegir el `C` más bajo.
  - **Me costó mucho entenderlo** ("no entendí nadota") y se me olvidan conceptos. Lo que funcionó: dejar el código y explicarlo con **penales** (patear 10 penales 1 día vs. 5 días). Por mi cuenta dije que para comparar hay que tener **el mismo arquero** = mismo examen (`random_state=42`, mismos grupos) → buena observación.
  - Creé **`glosario.md`** (privado, en `.gitignore`): un concepto por línea, para repasar antes de cada sesión.
  - Al tutor: ir más despacio, **una idea a la vez**, primero con una analogía cotidiana y sin jerga, antes de mostrar código.

- **2026-11-06 — Fase 2, sesión 18 (buscar el mejor `C` con un `for`).** Mismo día que la 17; quise seguir para terminar la fase. En `modelo/07_validacion.py` y `modelo/05_receta.py`.
  - `for c in [...]:` → pipeline con `C=c` → `cross_val_score` → promedio y `std`. Un `for` como el de la Fase 1, pero recorriendo valores de la perilla.
  - Categoría: `C=0.1` **0.362** (subajuste), `C=1` 0.550, `C=10` 0.677, **`C=100` 0.697** 🏆, `C=1000` 0.687 (sobreajuste). Forma de **"montaña"**: sube cada vez menos, llega a la cima y baja.
  - Prioridad: `C=1` 0.633, `C=10` 0.699, **`C=100` 0.703** 🏆, `C=1000` 0.687.
  - Predicciones: categoría gana `C=10` ❌ (ganó 100); `C=1000` empate o sobreajuste ✅ (bajó); prioridad gana `C=100` ✅; confianza del ticket de Billing sube ✅.
  - **Regla de empate:** diferencia ÷ `std` → 1 o menos = empate; 2 o más = ganador. `C=10` vs. `C=100` en categoría: 2 puntos ÷ 0.6 ≈ 3 → ganador (yo dije empate ❌). En prioridad: 0.4 ÷ 0.2 = 2 → en el límite; elegí `C=100` en ambos para que la receta tenga una sola perilla.
  - Me resultó muy confuso; acordamos repartir: yo ejecuto y pego, el tutor hace las cuentas de empate y las explica en una línea.
  - **Decisión: `C=100` en la receta `entrenar()`** → `.pkl` reentrenados y sobrescritos.
  - **Examen final** (`x_test`, nunca usado para elegir `C`): categoría macro F1 0.72 → **0.74** (accuracy 0.73); prioridad 0.72 → **0.73** (accuracy 0.74). La validación cruzada **anticipó** la mejora (+2 y casi nada) → elegir con 5 exámenes funcionó.
  - `06_cargar.py`: el ticket de la factura sigue siendo Billing / high, pero la confianza subió **0.44 → 0.71**. Con `C` alta el modelo "habla más seguro"; más seguro no es lo mismo que más acertado → el **umbral se elige después de fijar `C`** (las probabilidades cambian con `C`).
  - Tabla de experimentos actualizada (para el README):

    | Versión | Accuracy | Macro F1 |
    |---|---|---|
    | LR básica | 0.47 | 0.37 |
    | + `class_weight="balanced"` | 0.43 | 0.42 |
    | + bigramas `ngram_range=(1, 2)` | 0.53 | 0.55 |
    | + `stop_words="english"` | 0.56 | 0.58 |
    | LinearSVC (`C=1`) | 0.72 | 0.73 |
    | LR con `C=10` | 0.70 | 0.72 |
    | **LR con `C=100` (elegido con validación cruzada)** | **0.73** | **0.74** |

  - Frase para el README: "Elegí `C` con validación cruzada de 5 grupos (macro F1 0.677 ± 0.007 con `C=10` → 0.697 con `C=100`; `C=1000` empeoró por sobreajuste). El examen final confirmó la mejora: 0.72 → 0.74."

- **2026-11-09 — Fase 2, sesión 19 (umbral de confianza) → ✅ Fase 2 completada.** Archivo `modelo/08_umbral.py`.
  - Volví tras 3 días y no recordaba por qué sesión iba → la sección "Próximo paso" sirve justo para eso.
  - **Confianza** = `predict_proba(...).max()` (qué tan seguro está el modelo de su respuesta). **Umbral** = línea fija que yo elijo: confianza ≥ umbral → decide el modelo; menor → **revisión humana**. Analogía: **barra de salto alto** (subir la barra = menos tickets la saltan).
  - Recuperé el examen sin guardarlo: mismo CSV + mismo `train_test_split(..., random_state=42, stratify=y)` → los mismos **3.268** tickets (predicción exacta ✅). Solo `transform`, nunca `fit`.
  - **`.max(axis=1)`** = el máximo **de cada fila** (una confianza por ticket); sin `axis` da un solo número de toda la tabla. `confianza[:10]` = los 10 primeros.
  - Máscara + **`.sum()`** cuenta los `True`; **`.mean()`** da la **proporción**. f-strings: `:.0%` (porcentaje) y `:.2f` (2 decimales).
  - Umbral 0.50: 630 de 3.268 (**19 %**) a revisión humana; acierto en los que decide solo **0.73 → 0.82** (predicción "mayor" ✅).
  - `for` con varios umbrales (como el `for` de `C`):

    | Umbral | Revisión humana | Acierto del modelo |
    |---|---|---|
    | 0.50 | 19 % | 0.82 |
    | **0.60 (elegido)** | **31 %** | **0.86** |
    | 0.70 | 41 % | 0.90 |
    | 0.80 | 54 % | 0.92 |
    | 0.90 | 71 % | 0.94 |

  - **Regla:** subir el umbral → **sube** la revisión humana **y sube** el acierto. Las dos van juntas; no se ganan ambas cosas a la vez (trade-off).
  - Predicciones fallidas (de ahí salió la lección): al principio dije "revisión humana baja y acierta menos" (al revés en las dos); con 0.90 dije "casi ninguno a revisión humana" → fue **71 %**.
  - Error sin mensaje: puse el `for` **antes** del `print("Accuracy solo arriba")` → `arriba` quedó con el **último** valor del bucle (0.90) y mostró 0.94 en vez de 0.82 (igual que `ticket` en la sesión 5). Arreglo: el `for` al final.
  - **Decisión: umbral 0.60** ("el más equilibrado"). En 100 tickets/día: ~31 los revisa una persona y el modelo falla ~10 de los 69 que decide solo.
  - Nota honesta para el README: el umbral se eligió mirando el examen final (`x_test`); lo más limpio sería un conjunto de validación aparte.
  - Frase para el README: "Con un umbral de confianza de 0.60, el modelo clasifica solo el 69 % de los tickets con un 86 % de acierto, y envía el 31 % más dudoso a revisión humana (sin umbral: 73 %)."
  - Pendientes menores: umbral para el modelo de **prioridad** (no hecho); el comentario de `05_receta.py` aún dice `C=10` (el código ya usa `C=100`).

- **2026-11-10 — Fase 3, sesión 1 (¿qué es una API? + primer endpoint).** Archivo `app/main.py`.
  - **Analogía del restaurante:** cliente = página web, **mesero = API** (FastAPI), cocina = modelo (`.pkl`), **menú = endpoints**. El cliente nunca entra a la cocina.
  - Mi respuesta: si cambio el modelo, la API sigue funcionando → afinada: **la página web no tiene que cambiar** mientras el menú y el JSON sean los mismos (**separar responsabilidades**).
  - `pip install fastapi uvicorn` → 14 librerías (predicción "sí trae extras" ✅). **`fastapi`** = escribir el mesero; **`uvicorn`** = el local abierto que espera pedidos. Vienen `starlette` (base de FastAPI) y `pydantic` (revisa el formato de los datos). El `[notice]` de pip no es un error.
  - Código: `app = FastAPI()` (mesero vacío) → `@app.get("/")` (la **`@`** pega un cartel en el menú: esa dirección la atiende la función de abajo) → `def inicio(): return {...}` (el diccionario se convierte solo en **JSON**). `get` = "dame información"; `post` = "te mando algo" (para el ticket, próxima sesión).
  - Encender: `uvicorn app.main:app --reload` desde la raíz (`app.main` = `app/main.py` sin `.py`; `:app` = la variable; `--reload` = reinicia al guardar). El servidor **no termina**: se apaga con **Ctrl+C**.
  - `http://127.0.0.1:8000` → `127.0.0.1` = esta computadora, `8000` = la puerta. Predije "nada, porque no hay HTML" ✅ a medias: sale **solo el JSON**, sin diseño (la decoración es trabajo de la Fase 4).
  - **`/docs`** = menú automático de FastAPI → "Try it out" → "Execute" para probar endpoints sin escribir código.
  - **Códigos de estado:** **2xx** bien (200, predicho ✅), **4xx** error del cliente (404 = no está en el menú, predicho "empieza con 4" ✅), **5xx** error dentro de la API.
  - La terminal de `uvicorn` es el **cuaderno del mesero**: `127.0.0.1:23263 - "GET /hola HTTP/1.1" 404 Not Found` = quién, tipo, qué dirección, cómo le fue. Incluso el error llega en JSON (`{"detail":"Not Found"}`).

- **2026-11-10 — Fase 3, sesión 2 (endpoint `POST /clasificar`).** Mismo día que la sesión 1. En `app/main.py`.
  - **Cargar los `.pkl` una sola vez, al arrancar:** lo que está **fuera** de las funciones se ejecuta una vez al encender `uvicorn`; lo que está **dentro** de una función con `@app...` se ejecuta en cada pedido (la cocina se prepara antes de abrir). Predicción "`Modelos cargados` sale una sola vez aunque recargue" ✅ (salió antes de `Application startup complete`). Con `--reload`, cada vez que guardo se vuelve a cargar (normal mientras programo).
  - Orden del archivo: `import` arriba → preparar (mesero, modelos, formulario) → endpoints. Mi primera versión funcionaba pero estaba desordenada.
  - **`pydantic`:** `class Ticket(BaseModel): texto: str` = el **formulario** del pedido (una casilla `texto` de tipo `str`). `class` = un molde (por ahora). Si el pedido no cumple el formulario, se rechaza **antes** de llegar al modelo.
  - `@app.post("/clasificar")` + `def clasificar(ticket: Ticket)` → `ticket.texto` lee la casilla (con punto, no con corchetes). Primero solo repetía lo recibido (predicción "el mismo texto" ✅).
  - Probar en `/docs`: fila verde `POST` → "Try it out" → editar el "Request body" (reemplazar `string`, dejando **una** comilla a cada lado) → "Execute". Me costó entender estas instrucciones la primera vez → se explicaron paso a paso.
  - **422 Unprocessable Entity** (predicción "4, se equivoca el cliente" ✅):
    - Mandé `"mensaje"` en vez de `"texto"` → `"type": "missing"`, `"loc": ["body", "texto"]`, `"msg": "Field required"`. `pydantic` lo rechazó solo, sin `if`.
    - Escribí comillas dobles repetidas (`""The app is slow""`) → `"type": "json_invalid"`, `"loc": ["body", 15]` (carácter 15), `"Expecting ',' delimiter"`. "Esperaba una coma" en un lugar raro → casi siempre son las **comillas**.
  - Conectar la cocina: `nuevo = [ticket.texto]` (lista) → `transform` con **su propio** vectorizador → `predict(...)[0]` (**`[0]`** saca la respuesta del único ticket: `"Billing"` en vez de `["Billing"]`) → `round(predict_proba(...).max(), 2)`. Factura → **Billing and Payments / high / 0.71**, igual que `06_cargar.py` en la sesión 18 (mismos `.pkl` → mismas respuestas). Solo predije el código 200, no el contenido.
  - **500 Internal Server Error** al agregar `revision_humana = confianza < 0.60`: el navegador no da detalles (no se muestran las tripas de la cocina); el traceback está en la **terminal de `uvicorn`**. Causa: `confianza` viene de numpy, así que la comparación da **`numpy.bool`** ("moneda de otro país") y FastAPI no sabe convertirla a JSON. Arreglo: `bool(confianza < 0.60)` (como `str(id_ticket)` en la Fase 1). El decimal de numpy sí pasaba porque se parece tanto al de Python que FastAPI lo acepta. No lo entendí solo → se explicó con la analogía.
  - Resultados: factura → `revision_humana: false` (0.71 ≥ 0.60). **"The app is slow" → Product Support / low / 0.93 / false** (predicción `false` ✅).
  - **Hallazgo:** un ticket de 4 palabras vagas salió **más seguro** (0.93) que la factura (0.71), y en el par más confundido (Technical ↔ Product). Con `C=100` el modelo "habla seguro" y el umbral se eligió con tickets largos del examen → **cambio de distribución** visto en mi propia API. Frase para el README/entrevistas: "Al probar la API descubrí que tickets muy cortos salían con 93 % de confianza aunque eran ambiguos. El umbral de confianza no basta: hay que probar el sistema con casos reales, no solo con el examen."
  - Pendiente: regla extra, p. ej. tickets con **menos de N palabras → revisión humana** (decidir N mirando datos).
  - Ya tengo **mi modelo funcionando dentro de una API** 🎉.

- **2026-11-11 — Fase 3, sesión 3 (guardar tickets en SQLite).** Archivos `app/basedatos.py` y `app/main.py`.
  - Repaso: `get`/`post` ✅, 422/500 ✅, `bool()` a medias. Confundí `Ticket(BaseModel)` con el mesero → **mesero = `FastAPI()`; formulario = `BaseModel`**. Agregué una sección "API (Fase 3)" a `glosario.md`.
  - Para qué: la API clasificaba y **olvidaba**. **Base de datos = archivador**, **tabla = hoja**, **fila = un ticket**, **columna = un dato**.
  - Columnas: dije las 4 del modelo; faltaban **`id`** (número único; distingue dos tickets con el mismo texto) y **`texto`** (sin la pregunta, la respuesta sirve de poco).
  - **¿Por qué no `.json`?** Hay que cargar y reescribir **todo** el archivo. Con dos usuarios al mismo tiempo, uno sobrescribe al otro y **un ticket se pierde sin error** (predije "la API no responde" ❌: sí responde, el problema es más traicionero).
  - **SQL Server** (pregunta mía): base de datos de Microsoft, muy usada en bancos y empresas grandes de Ecuador. Las tres (SQLite, PostgreSQL, SQL Server) hablan **SQL**; con SQLAlchemy se cambia sobre todo la línea del `create_engine`. **Decisión pendiente para la Fase 6: PostgreSQL o SQL Server.**
  - `pip install sqlalchemy` → **2.1.8**. Predije "trae sus librerías" ✅ a medias: necesita `typing-extensions`, pero ya estaba (llegó con `pydantic`) → `Requirement already satisfied`. `pip freeze` hecho.
  - `app/basedatos.py`: `motor = create_engine("sqlite:///data/tickets.db")` (la **dirección** del archivador; en `data/`, que está en `.gitignore`), `class Base(DeclarativeBase)` (hoja en blanco obligatoria), `class TicketDB(Base)` con `__tablename__ = "tickets"` y columnas `Mapped[...]` (molde de la hoja; `id` con `primary_key=True`, lo numera la base de datos sola), y `Base.metadata.create_all(motor)` = crea las hojas que **todavía no existan** (predicción "si ya está, la deja" ✅).
  - **Dos moldes:** `Ticket` (formulario del cliente, solo `texto`) y `TicketDB` (hoja del archivador, 6 columnas).
  - Predije que `tickets.db` aparecería en `data/` ✅ y que se leería como texto ❌: es **binario** (como el `.pkl`); VS Code no lo muestra. Pesa 8 KB aun vacío (trae la hoja sin filas).
  - Guardar en `POST /clasificar`: `with Session(motor) as sesion:` (una visita al archivador; `with` como en `open`) → `fila = TicketDB(...)` (sin `id`) → `sesion.add(fila)` → **`sesion.commit()`** (el "guardar"; sin él no se guarda nada y **no da error**, como el `json.dump` olvidado de la Fase 1) → `id_ticket = fila.id`. La respuesta ahora incluye `"id"`.
  - **`import` ejecuta el archivo importado:** al encender `uvicorn` sale `Base de datos lista` **antes** de `Modelos cargados` (línea 5 vs. líneas 10–12).
  - Dos facturas iguales → `id` 1 y 2 ✅, y el ticket 1 **sobrevivió al Ctrl+C**. SQLite guarda `revision_humana` como **0/1** (no tiene `True`/`False`); SQLAlchemy traduce.
  - `GET /tickets`: `sesion.scalars(select(TicketDB)).all()` (pregunta "dame todas las filas") + `for` + `append` de diccionarios (completé yo las 6 columnas ✅). Respuesta = **lista de diccionarios** (`[ { }, { } ]`), lo que recibirá la página de la Fase 4. Predicciones: 2 tickets ✅, `false` y no `0` ✅.
  - Errores (ninguno era de mi código):
    - Traceback largo con `KeyboardInterrupt` → `During handling of the above exception, another exception occurred` → `CancelledError`. = **dos errores encadenados**; el que explica está **arriba**. Era yo apagando con Ctrl+C (`_on_sigint`); ninguna línea de mi código en el traceback. Las rutas `Python311\Lib\asyncio` son normales (librerías que vienen con Python); las de `.venv\...\site-packages` confirman que el entorno estaba activo.
    - `ModuleNotFoundError: No module named 'app'` → ejecuté `main.py` con el botón **▷**: Python busca los `import` desde la carpeta del archivo (`app/`) y no encuentra `app/app/`. **`main.py` se enciende solo con `uvicorn app.main:app --reload` desde la raíz.**
    - En `/docs` ejecuté `GET /` en vez de `GET /tickets` (200, pero era otra puerta).
  - Ya tengo una API que **clasifica, guarda y lista** 🎉.

- **2026-11-12 — Fase 3, sesión 4 (un ticket por `id`, 404 y filtro).** En `app/main.py`.
  - Repaso: tabla/fila/columna ✅ (dije "columna = atributo", buena palabra; la "hoja en blanco" era `Base`, no la tabla), `create_all` ✅, `commit()` olvidado ✅. No recordé por qué ▷ falla → "buscar la cocina estando **dentro** de la cocina".
  - Para qué: el panel necesita **un** ticket (clic en el #57) y **bandejas** (solo revisión humana), no siempre los 10.000.
  - Predije **404** para un `id` inexistente ✅ (se equivoca el cliente; 200 vacío sería mentir; 500 = API rota).
  - `@app.get("/tickets/{id_ticket}")` + `def ver_ticket(id_ticket: int)` = dirección con **hueco**; `sesion.get(TicketDB, id_ticket)` = "tráeme la hoja con este `id`". Completé yo el diccionario ✅.
  - Resultados: `1` → 200 ✅. `abc` → `/docs` no dejó enviarlo; desde la **barra del navegador** (los `get` se piden así) → **422** `int_parsing`, `loc: ["path", "id_ticket"]`, sin escribir ningún `if`. `99` → **500** (predije 4xx ❌).
  - Leí el traceback de `uvicorn` (ayuda para encontrarlo: Ctrl+C → `cls` → encender → pedir el 99): `AttributeError: 'NoneType' object has no attribute 'id'` en `main.py` línea 54, `^^^` bajo `fila.id`. **`sesion.get` devuelve `None` sin avisar** si no encuentra la hoja.
  - **No entendí la lección al principio** → funcionó la analogía del **archivista que vuelve con las manos vacías**: el problema no es que la hoja no exista, sino **leerla sin mirar antes**. Respondí bien las 3 preguntas (trae nada / se bloquea la API / mirar las manos del archivista) y luego se tradujo a código.
  - Arreglo: `from fastapi import FastAPI, HTTPException` + `if fila is None: raise HTTPException(status_code=404, detail="Ticket no encontrado")`. **`raise`** = lanzar un error a propósito; corta la función como `return`. Primero escribí `if not fila:` (funciona; `is None` es más preciso) y luego lo cambié. Resultado: 99 → `{"detail":"Ticket no encontrado"}` (mismo formato que el 404 de FastAPI), 1 → 200 ✅. Sin `Traceback` en la terminal: **error controlado (404) vs. API rota (500)**.
  - Ticket vago *"Hello, I need help with my account"* → `id` 3, **0.26**, `revision_humana: true` (3 predicciones ✅). Salió *Technical Support / high* sin decir nada del problema → por eso existe la revisión humana.
  - **Parámetro de consulta** (*query parameter*) = "instrucciones extra" después del **`?`** (`café, sin azúcar`): `/tickets?revision_humana=true`. Antes de programarlo, la API lo **ignoró** y devolvió los 3 (mesero que no conoce la instrucción; sin error).
  - Código: `def listar_tickets(revision_humana: bool | None = None)` (**`= None`** = opcional; `/tickets` sigue igual) → `consulta = select(TicketDB)` → `if revision_humana is not None: consulta = consulta.where(TicketDB.revision_humana == revision_humana)` (**`.where`** = "donde", una máscara como en pandas, pero la hace el archivador) → `sesion.scalars(consulta).all()`.
  - Error sin mensaje: copié literalmente los **`...`** del tutor (culpa del tutor por no aclararlo) → se borraron el `for` y el `return` → todo salía **`null`**. `...` es código válido en Python; **una función sin `return` devuelve `None`** → `null` en JSON.
  - Resultado: `/tickets` → 3, `?revision_humana=true` → 1 (id 3, la **bandeja de revisión**), `=false` → 2. Mismo endpoint, distintas instrucciones.
  - **`False` ≠ `None`:** con `if revision_humana:` el `=false` no filtraría (devolvería los 3, sin error); `is not None` pregunta "¿mandó la instrucción?". No entendí la pregunta → se explicó con una tabla. **Repasarlo en la sesión 5.**
  - Hoy casi no hice predicciones al final (sesión larga, cansado).

- **2026-11-13 — Fase 3, sesión 5 (repaso, filtro por prioridad y fecha).** En `app/main.py` y `app/basedatos.py`. Se subió junto con la sesión 4 (su commit había quedado pendiente).
  - Repaso de la sesión 4: "manos vacías" = `None` ✅, `HTTPException` ✅, `.where` = condición ✅; no recordé el 500 de leer `None` con seguridad. `False` ≠ `None` se repasó con el formulario "¿Fumas?" (Ana `True`, Beto `False`, Carla `None`).
  - **Filtro `?prioridad=`:** primero dupliqué toda la función como `/tickets/prioridad/{prioridad}` → se borró; lo correcto era agregar un parámetro opcional (`prioridad: str | None = None`) y un segundo `if ... is not None:` con `.where`. **Escribí yo el segundo `if`.** Los filtros se combinan con **`&`**: `?prioridad=high&revision_humana=true` → solo el ticket 3.
  - Errores sin mensaje: mis cambios **no estaban guardados** (punto ● en la pestaña → Ctrl+S) y luego `uvicorn` seguía sirviendo **el código viejo** (`?prioridad=low` devolvía los 3). Lección: si algo "no hace caso", **guardar y reiniciar `uvicorn`** antes de buscar el error en mi código. Que el resultado coincida con mi predicción no prueba que esté bien.
  - **`[]` con 200 vs. 404:** pedir **una cosa concreta** que no existe (`/tickets/99`) → 404; pedir **una lista** sin coincidencias (`?prioridad=low`) → 200 con `[]` ("hoy no hay pasteles de fresa").
  - **Fecha:** `from datetime import datetime` (viene con Python, sin `pip install`) y `fecha: Mapped[datetime] = mapped_column(default=datetime.now)` = **sello automático de "RECIBIDO"**: lo pone la API, no el cliente. **Sin paréntesis** = se entrega la máquina de sellar (una hora por ticket); con `()` todos tendrían la hora del arranque, sin error.
  - Predije que `create_all` agregaría la columna ❌ → `sqlite3.OperationalError: no such column: tickets.fecha`. El traceback muestra la pregunta real en **SQL** (`SELECT tickets.id, tickets.fecha, ... FROM tickets`). `create_all` solo mira si la hoja **existe**; no la modifica. En una empresa se usa una **migración** (**Alembic**); como mis datos eran de prueba: Ctrl+C (en Windows el archivo en uso no se deja borrar) → `Remove-Item data\tickets.db` → encender → `[]` (predicción ✅).
  - Predije que la fecha **no** saldría en la respuesta aunque estuviera guardada ✅, con la razón correcta: **el archivador decide qué se guarda; el mesero decide qué se muestra**. Agregué `"fecha": fila.fecha` en `listar_tickets` y `ver_ticket` (lo mismo dos veces → refactorizar en una función).
  - Formato: `"2026-11-13T15:15:03.912357"` = **ISO 8601** (año-mes-día, `T`, hora). Se queda así en la API (estándar, sin confusión día/mes, se ordena bien); ponerlo bonito (`13/11/2026 15:15`) es trabajo de la página web (Fase 4). FastAPI sí convierte `datetime` a JSON (no como `numpy.bool`).
  - `POST /clasificar` todavía **no** devuelve la `fecha` (solo los listados).

- **2026-11-15 — Fase 3, sesión 6 (refactorizar con `fila_a_diccionario` + fecha en `POST /clasificar`).** Commit y push hechos (`28501d7`). En `app/main.py`.
  - Repaso: `create_all` → dije "borras la orden"; lo correcto es que **no hace nada** si la hoja ya existe (no la revisa ni le agrega columnas). Migración = **Alembic** ✅. `default=datetime.now` ✅ (con `()` todos los tickets tendrían la hora del arranque). `?prioridad=low` sin resultados → dije 404 ❌: es **200 con `[]`** (pedir una **lista** vacía no es error; pedir **una cosa** que no existe sí → 404). Sin `HTTPException`, `/tickets/99` daría **500** ✅.
  - **Refactorizar:** el diccionario de 7 columnas estaba escrito dos veces (dos "plantillas" del mismo formulario: si cambias una y olvidas la otra, un endpoint muestra el dato y el otro no, **sin error**). Creé `def fila_a_diccionario(fila)` y por mi cuenta lo escribí **en varias líneas** (una columna por línea, más fácil de leer). Los endpoints ahora hacen `resultado.append(fila_a_diccionario(fila))` y `return fila_a_diccionario(fila)`.
  - La función **no lleva `@app`** ✅: `@app` pega el cartel en el menú; esta es una herramienta interna de la cocina.
  - Predicción "saldrá igual" ✅ con la razón correcta → que salga **idéntico** es la prueba de una buena refactorización.
  - **Pregunté yo** por qué no usarla también en `clasificar` → había una **tercera plantilla** (5 claves, sin `fecha` ni `texto`). Cambio: `respuesta = fila_a_diccionario(fila)` **dentro** del `with` (la `fecha` la pone el archivador; para leerla la fila debe seguir conectada) y `return respuesta` fuera.
  - Predije 5 claves y salieron 5… pero era **`uvicorn` sirviendo el código viejo** (igual que en la sesión 5). Ctrl+C → encender → **7 claves**, `id` 3 (el ticket 2 sí se guardó aunque la respuesta fuera la vieja). Otra vez: **coincidir con la predicción no prueba que esté bien**.
  - Hallazgo: *"I cannot log in… my password is incorrect"* → **Billing and Payments**, confianza **0.48** → `revision_humana: true`. El modelo se equivocó, pero **el umbral lo detectó solo** y lo mandó a una persona.
  - Creé un prompt de contexto para usar Gemini como tutor en paralelo (lo que avance ahí debo copiarlo yo a esta bitácora).
  - Extensiones de VS Code recomendadas: **Error Lens**, **indent-rainbow** (por mis errores de sangría), **SQLite Viewer** (para ver `tickets.db`), Rainbow CSV, Path Intellisense, Material Icon Theme, Git Graph. Fase 4: Live Server y Prettier. **No** instalar autocompletado con IA (Copilot, etc.) por ahora: quiero aprender escribiendo a mano.

- **2026-11-15 — Fase 3, sesión 7 (regla de tickets cortos).** Mismo día que la sesión 6. Commit y push hechos (`e9843fc`). Archivos `modelo/09_palabras.py` y `app/main.py`.
  - Repaso: refactorización bien hecha = **la respuesta** sale idéntica (dije "las mismas filas"; las filas ni se tocan) ✅ a medias; la fila se lee dentro del `with` porque afuera "no hay a quién preguntarle" ✅; la respuesta vieja → se reinicia **`uvicorn`** (el local), no "el main" (la receta) ✅.
  - **Por qué el modelo sale tan seguro con textos cortos:** dije "no sabe qué hacer y bota por botar" ✅ → afinado: **bota con seguridad**, así que **no sabe que no sabe**. Nunca vio tickets tan cortos (cambio de distribución), una sola palabra decide todo y con `C=100` "habla seguro". Analogía del **doctor**: el paciente dice solo "me duele" → no se receta con 93 % de seguridad.
  - **Contar palabras de una columna:** `df["texto"].str.split().str.len()` (`split` corta en lista de palabras, `len` las cuenta). **`.describe()`** = resumen: `count`, `mean`, `std`, `min`, `25%`/`50%`/`75%` (cuartiles: formar los tickets en fila del más corto al más largo) y `max`.
  - Resultado: `min` **2**, mediana **60** (no 55 como en la Fase 2: ahora se cuenta `subject` + `body`), `max` **175**. Predije 50 y 100 ❌ ❌ → fallar fue útil: un ticket de 2 palabras era la sorpresa.
  - Máscara `df[df["palabras"] < 10]` → **188** tickets (predije 20 ❌), solo el **1.2 %**. Los cortos del dataset son **específicos** (*unauthorized access*, *downtime*, *SaaS*), a diferencia de "The app is slow" → lo que importa es la **información**, no solo las palabras; contar palabras es una regla simple a propósito (mejora futura).
  - `for` con `.mean()` y `:.1%`: menos de 5 → 0.1 %, 10 → **1.2 %**, 15 → 5.0 %, 20 → 9.6 %, 30 → 18.7 % (predije 15 %, "menos que el 25 %" ✅). Salto de 10 a 15 (×4) → por debajo de 10 el modelo está en territorio casi desconocido.
  - **Decisión: N = 10.** Comprobado con mis tickets: "The app is slow" (4) y "Hello…" (7) → revisión; la factura (11) pasa. Ojo honesto: los porcentajes son del **dataset**; los usuarios reales escriben más corto, así que la regla podría atrapar más tickets en la vida real.
  - Código en `clasificar`: `palabras = len(ticket.texto.split())` (un solo texto → sin `.str`) y `revision_humana = bool(confianza < 0.60 or palabras < 10)` (`or` de la Fase 1: basta que una sea `True`).
  - Error en `/docs`: escribí `{ {texto: "The app is slow"} }` → **422 `json_invalid`**, `loc: ["body", 4]`, *"Expecting property name enclosed in double quotes"* → llaves de más y `texto` sin comillas. JSON es más estricto que Python: **solo comillas dobles**, un solo par de llaves. Correcto: `{"texto": "The app is slow"}`.
  - Resultados: "The app is slow" → confianza **0.93** (igual: el modelo no cambió) pero `revision_humana: true` ✅. Factura → 0.71, `false` (predicciones ✅ ✅) → la regla no rompió nada.
  - **El modelo opina (confianza), las reglas del sistema deciden (revisión humana).** Dos redes de seguridad: umbral 0.60 (atrapó "I cannot log in…", 0.48) y menos de 10 palabras (atrapó "The app is slow", 0.93).
  - Frase para el README: "Al probar la API vi que tickets muy cortos salían con alta confianza aunque eran ambiguos. Medí el dataset: solo el 1.2 % de los tickets de entrenamiento tenía menos de 10 palabras. Agregué una regla: menos de 10 palabras → revisión humana, además del umbral de confianza 0.60."

- **2026-11-16 — Fase 3, sesión 8 (CORS).** Commit y push hechos (`f4296fe`). En `app/main.py`.
  - Repaso: mediana ✅ a medias (no es que la mitad tenga 60 palabras: el ticket **del medio** tiene 60 → mitad con 60 o menos, mitad con 60 o más). N = 10 ✅ a medias (no medimos que el modelo "falle": medimos que solo el **1.2 %** del dataset tenía menos de 10 palabras → territorio desconocido). `0.93 or 4 palabras` → razoné bien ("va a revisión humana") pero dije `False`: es **`True`** (primero preguntarse qué **significa** la variable). `{'texto': ...}` ❌ → JSON solo acepta **comillas dobles**. No recordé "**el modelo opina, las reglas deciden**".
  - **CORS** = **lista de visitas permitidas**. Analogía: la API es una oficina; el **navegador es el guardia**. `/docs` es "de la casa" (`127.0.0.1:8000`); la página de la Fase 4 (Live Server, `127.0.0.1:5500`) será una **visita**. Sin la lista, el guardia bloquea la respuesta. La lista la escribe la API, pero quien la hace cumplir es el navegador.
  - Predicción con trampa: dije "la API no recibe el pedido" ❌ → para un `GET` la API **sí lo recibe**, responde **200** y lo anota en `uvicorn`; el guardia bloquea la **respuesta** cuando vuelve. Lección: con un error de CORS, `uvicorn` muestra 200 y aun así la página no recibe nada (el error se ve en la consola del navegador).
  - Probar sin página web: segunda terminal + `curl.exe -i -H "Origin: http://127.0.0.1:5500" http://127.0.0.1:8000/tickets` (**`.exe`** porque en PowerShell `curl` es otro comando; **`-i`** = ver los **encabezados**, las "etiquetas del sobre"; **`-H`** = agregar un encabezado, aquí "vengo de 5500"). Antes del cambio: los tickets llegaban, pero **sin** la línea `access-control-allow-origin` (el sello). No escribí la predicción antes de ejecutar.
  - Código: `from fastapi.middleware.cors import CORSMiddleware` + `app.add_middleware(CORSMiddleware, allow_origins=["http://127.0.0.1:5500", "http://localhost:5500"], allow_methods=["*"], allow_headers=["*"])` justo debajo de `app = FastAPI()`. **Middleware** = **recepcionista**: todas las respuestas pasan por él → no se toca ningún endpoint. `127.0.0.1` y `localhost` son la misma computadora, pero el guardia compara el **texto exacto**. `allow_origins=["*"]` funciona, pero deja la puerta abierta a cualquiera → mejor una lista concreta.
  - Resultados (predicciones ✅ ✅): `5500` → `access-control-allow-origin: http://127.0.0.1:5500` (el sello lleva **el nombre de la visita**); `9999` → sin sello. En las dos aparece `vary: Origin` (señal de que hay recepcionista, no es el sello). Dije "si fuera 8000, sí" ❌: el recepcionista solo mira **su lista**, no el puerto de la API.
  - La API ya está lista para la página web de la Fase 4.

- **2026-11-16 — Fase 3, sesión 9 (constantes, filtro por categoría y orden por fecha).** Mismo día que la sesión 8. Commit y push hechos (`eb9ffce`, junto con la bitácora de la sesión 8). En `app/main.py`.
  - Repaso: guardia = navegador ✅; la lista la escribe **la API** y el middleware (recepcionista) la usa ✅ a medias; `-i` = encabezados ✅; no contesté lo del 200 ni lo del middleware. `0.80 y 25 palabras` → `False` ✅, pero expliqué "cumple una condición, va a revisión" (al revés: **ninguna** se cumple → **no** va a revisión).
  - **Truco:** leer la variable como pregunta: *"¿Revisión humana?"* → `True` = sí, `False` = no. Y leer `<` en voz alta: `palabras < MINIMO_PALABRAS` = "¿tiene **menos** de…?".
  - **Números mágicos** (`0.60`, `10` sueltos dentro de la función) → **constantes** en MAYÚSCULAS arriba del archivo (convención, Python no lo obliga): `UMBRAL_CONFIANZA = 0.60` y `MINIMO_PALABRAS = 10`, con comentarios míos. El nombre lo elijo yo; debe coincidir en todos lados. Predicción "sale igual, `true`" ✅ (refactorización).
  - Experimento con `MINIMO_PALABRAS = 3`: predije `true` ❌ → **`false`** ("¿4 es **menor** que 3?" → no; `False or False` = `False`). Que 4 sea **mayor** significa que la regla **no** lo atrapa. Con 5 respondí bien: `True` porque 4 < 5 ✅. El `false` también probó que `uvicorn` usaba el código nuevo. Una sola línea cambia el comportamiento de todo el sistema → para eso sirve la perilla con nombre.
  - **Filtro `?categoria=`:** lo escribí **solo** (parámetro opcional + tercer `if ... is not None:` con `.where`) ✅.
  - Error sin mensaje: salían los 8 tickets. Primero miré la "Request URL" de **otra caja** (`POST /clasificar`; cada endpoint en `/docs` tiene la suya) y luego la casilla `categoria` no aparecía → `uvicorn`/página viejos (**tercera vez**, tras las sesiones 5 y 6). Regla: **Ctrl+S → reiniciar `uvicorn` → F5**.
  - `%20` = un **espacio** dentro de una dirección web (lo pone el navegador). `billing and payments` en minúsculas → **200 con `[]`**: `.where` compara **texto exacto** (`"Hardware"` ≠ `"hardware"`). En la Fase 4: **menú desplegable** con las categorías exactas. `Billing and Payments` → 4 tickets (ids 1, 2, 3, 5); dije "creo yo" → **comprobar contando**, no creer.
  - **Orden:** `consulta = consulta.order_by(TicketDB.fecha.desc())` **antes** de `sesion.scalars(...)` (es parte de la pregunta). `desc` = de más nuevo a más viejo; `asc` = al revés. Predicciones ✅ ✅: sin filtros 8 → 1; Billing 5, 3, 2, 1. Los `.where` eligen **qué**; el `.order_by` decide **en qué orden**.
  - Hallazgo: el ticket 8 ("The app is slow", hecho con `MINIMO_PALABRAS = 3`) quedó con `revision_humana: false` → **la base de datos guarda la decisión del momento; cambiar la regla no reescribe el pasado**. Idea para el README/Fase 6: guardar con qué umbral se decidió cada ticket.
  - Volví a olvidar escribir predicciones antes de ejecutar en algunos pasos.

- **2026-11-21 — Fase 3, sesión 10 (`PATCH`: la persona corrige al modelo).** Commit y push hechos (`0f421d6`). En `app/main.py`.
  - Volví después de ~5 días (capacitación del trabajo y tesis).
  - Repaso: `0.85 y 25 palabras` → `False` ✅. `billing and payments` → 200 ✅, pero lo expliqué como "ingresa algo correcto": es **"busqué y no hay coincidencias"** (lista vacía ≠ error). Ticket 8 no cambió ✅ → mejor analogía: **boleta ya impresa** (la regla nueva solo afecta a los tickets que lleguen después).
  - **`PATCH`** = el **jefe de cocina con lapicero**: corrige **una parte** de una comanda que **ya existe** (*patch* = parche). `GET` lee, `POST` crea uno nuevo, `PATCH` corrige.
  - Un `PATCH` necesita dos cosas: **cuál** (el `id`, en la **dirección**, como en `ver_ticket`) y **qué cambiar** (en el **cuerpo**, como el `texto` en `clasificar`). Dije "el ticket y las categorías" ✅ casi. Predije **200** para el #99 que no existe ❌ → es **404** (`HTTPException` era la herramienta correcta, pero el número es 404).
  - Código: formulario `class Correccion(BaseModel): categoria: str` (junto a `Ticket`; la puse entre endpoints y la moví: **primero se prepara, después los endpoints**) + `@app.patch("/tickets/{id_ticket}")` / `def corregir_ticket(id_ticket: int, correccion: Correccion)` → `sesion.get` → `if fila is None: raise HTTPException(404)` (copiado de `ver_ticket`: reusar un patrón está bien si lo entiendo) → `fila.categoria = correccion.categoria` (el lapicero) → `fila.revision_humana = False` → `sesion.commit()` → `return fila_a_diccionario(fila)`. Dos endpoints pueden compartir dirección si el tipo de pedido es distinto.
  - Escribí la versión completa yo solo (el tutor pedía solo "repetir lo recibido" primero), pero con `revision_humana = True`. Leyéndola como pregunta ("¿**necesita** revisión humana?" → ya la revisó una persona) llegué a **`False`** ✅. Con `True` el ticket se quedaba para siempre en la bandeja, **sin error**.
  - Me confundí con los números de línea al explicar el código → el tutor lo puso en una tabla línea por línea. Recordé mal que el 404 significa "no hay coincidencias": **404 = esa cosa no existe**; **200 `[]` = la lista no tiene coincidencias**.
  - Color de `PATCH` en `/docs`: predije naranja ❌ → **turquesa** (naranja es `PUT`).
  - Prueba: `PATCH /tickets/3` con `{"categoria": "Technical Support"}` (el *"I cannot log in…"* que salió Billing) → `revision_humana: false` ✅ y **desapareció de la bandeja** `?revision_humana=true` ✅. `PATCH /tickets/99` → **404** ✅ (revancha).
  - No supe qué `id` anotar → se explicó: el número `"id"` del bloque del ticket en la respuesta de `GET /tickets`.
  - Olvidé cómo encender todo: `.venv\Scripts\Activate.ps1` → `uvicorn app.main:app --reload` → `/docs`.
  - **Problema detectado:** el ticket 3 ahora dice `Technical Support` con `confianza 0.48`, pero ese 0.48 era la seguridad en **Billing**, y lo que dijo el modelo se perdió (el lapicero lo tachó). Idea: guardar **lo que dijo el modelo** y **lo que corrigió la persona** por separado → contar errores del modelo y **reentrenar** con las correcciones.
  - Ya tengo el ciclo completo: llega → el modelo opina → las reglas mandan a revisión → **la persona corrige** → sale de la bandeja 🎉.

- **2026-11-29 — Fase 3, sesión 11 (guardar la corrección sin borrar al modelo).** En `app/basedatos.py` y `app/main.py`.
  - Volví tras ~8 días.
  - Repaso: `POST` crea / `PATCH` corrige ✅; de dónde vienen los datos del `PATCH` → "no sé" → **cuál** = la **dirección** (`/tickets/3`), **qué** = el **cuerpo** (JSON), como un sobre y su carta. `revision_humana = False` ✅ (lo razoné por el significado). 404 vs. 200 `[]` → dije **500 en los dos** ❌ (**tercera sesión** con este tema). Analogía nueva de la pastelería: "dame **el** pastel #99" → 404; "dame **los** de fresa" → 200 `[]`; "la pastelería se incendió" → 500.
  - Diseño: elegí **agregar otra casilla** ✅ y "guardar solo a veces". Con la tabla siempre / a veces llegué a que lo del **modelo** existe **siempre** y la corrección **solo a veces** → `categoria` (modelo, nunca se toca) + **`categoria_humana`** nueva, que queda vacía hasta que alguien corrija. Analogía: boleta del mesero (siempre) + nota del jefe con lapicero (a veces).
  - `categoria_humana: Mapped[str | None]` = "texto **o** nada" (como `str | None = None` en los filtros). La misma "nada" tiene tres nombres: `None` (Python), `NULL` (SQL), `null` (JSON).
  - Predije el error de `create_all` con la razón correcta ✅ (no agrega columnas a una hoja que ya existe). El traceback mostraba la pregunta en SQL con `tickets.categoria_humana` y `WHERE tickets.id = ?` / `parameters: (2,)` → había ejecutado `GET /tickets/{id}`, no la lista. Arreglo igual que en la sesión 5: Ctrl+C → `Remove-Item data\tickets.db` → encender → `[]` (predicción ✅).
  - Dije que `categoria_humana` saldría `null`, pero **no aparecía**: faltaba en `fila_a_diccionario` (otra vez: **el archivador decide qué se guarda; el mesero decide qué se muestra**). Lo revisé en vez de quedarme con la predicción. Una línea en `fila_a_diccionario` → la casilla aparece en los **4** endpoints (lo que se gana con la refactorización de la sesión 6). Predije 8 claves ✅.
  - `PATCH`: no encontraba las líneas → **Ctrl+G** + número de línea. Cambié **los dos lados**: `fila.categoria_humana = correccion.categoria_humana` → habría dado **500** (`AttributeError`: el formulario `Correccion` solo tiene `categoria`). Lo descubrí yo leyendo el formulario. **Izquierda del `=`** = casilla de la hoja (`TicketDB`); **derecha** = casilla del formulario (`Correccion`): dos moldes con nombres propios.
  - `PATCH /tickets/2` con `{"categoria": "Technical Support"}` → `categoria: Product Support`, `categoria_humana: Technical Support`, `revision_humana: false` (3 predicciones ✅ ✅ ✅). Ahora `confianza 0.93` **cuadra**: es la seguridad del modelo en la categoría que sigue guardada (en la sesión 10, el 0.48 quedaba junto a otra categoría).
  - Con esto ya se puede medir: tickets donde `categoria_humana` ≠ `categoria` = **errores del modelo** → base para reentrenar con correcciones (idea para la Fase 6 / README).

- **2026-12-08 — Fase 3, sesión 12 (corregir también la prioridad) → ✅ Fase 3 completada.** En `app/basedatos.py` y `app/main.py`. (Empezó el 2026-12-02 y terminó el 2026-12-08.)
  - Repaso: casilla nueva para no perder la predicción ✅; izquierda = hoja / derecha = formulario ✅ (pero la derecha es lo que escribió la **persona**, no el modelo). Ticket sin corregir → dije "lista vacía" ❌: es **`null`** (una **casilla** vacía) vs. **`[]`** (una **bandeja** sin tickets). Pastelería: `/tickets/99` → **404 ✅** (¡por fin!); lista sin coincidencias → no respondí (**200 `[]`**); pastelería incendiada → dije 505 ❌ → **500**. Trampa: sin `.pkl` la API ni siquiera enciende (se cargan al arrancar → `FileNotFoundError` en `uvicorn`).
  - Configuré `/autocompact` (400k para todos los modelos): la bitácora guarda el progreso aunque se resuma la conversación.
  - Con `categoria: str` obligatoria, mandar solo `{"prioridad": "high"}` → predije **404** ❌ → es **422** (falta una casilla obligatoria; `pydantic` rechaza **antes** de entrar a la función). Tabla: **422** = formulario mal llenado (pydantic), **404** = mi `if fila is None`, **500** = nadie lo atrapó.
  - Formulario flexible: `categoria: str | None = None` y `prioridad: str | None = None`. Errores en el camino: primero las dejé **obligatorias** (`str` sin `= None`); después copié **`bool`** del ejemplo de los filtros. Lección: al copiar un patrón se copia la **forma** (`X | None = None`); el **tipo** se decide según el dato (`"high"` es texto, no sí/no).
  - **Experimento con trampa** (antes de tocar el `PATCH`): ticket 2 ya corregido + `{"prioridad": "high"}` → predije 200 / `categoria_humana` borrada a `null` / `prioridad` igual (✅ ✅ ✅). Con **200 y sin error**, el sistema **borraba la corrección anterior** y no guardaba la prioridad: `correccion.categoria` valía `None` y la línea escribía igual.
  - Arreglo: `if correccion.categoria is not None:` antes de escribir (como los filtros: "¿**mandó** la instrucción?"). Lo escribí bien solo.
  - Me adelanté con la prioridad pero escribía en `fila.prioridad` (la del **modelo**) → lo razoné yo: hay que conservar la primera predicción → casilla **`prioridad_humana`** (en `TicketDB` y en `fila_a_diccionario`). Predije que había que borrar `tickets.db` y que en una empresa se usaría **Alembic** ✅.
  - La línea del `PATCH` me costó **3 intentos**: `correccion.prioridad = fila.prioridad_humana` (lados al revés) → `correccion.prioridad_humana = fila.prioridad_humana` → `fila.prioridad_humana = correccion.prioridad_humana` (el error de la sesión 11, `AttributeError`) → ✅ `fila.prioridad_humana = correccion.prioridad`. Lo que funcionó: poner al lado la línea correcta de la categoría y desarmarla en una tabla. **Regla: `_humana` solo existe en la hoja (`fila`); el formulario (`correccion`) usa los nombres cortos.**
  - Prueba final (`tickets.db` nuevo): `POST` "The app is slow" → `PATCH {"categoria": "Technical Support"}` → `PATCH {"prioridad": "high"}` → `Product Support / Technical Support / low / high` (4 predicciones ✅ ✅ ✅ ✅). La corrección de categoría **sobrevivió** al segundo `PATCH`.
  - **Fase 3 completa.** La API clasifica (categoría, prioridad, confianza + reglas de revisión), guarda con fecha, lista con filtros y orden, muestra uno por `id` (404), corrige categoría y prioridad sin borrar al modelo, y tiene CORS para la página web. Queda para la Fase 6: contar errores del modelo con las correcciones y reentrenar.

- **2026-12-10 — Fase 4, sesión 1 (¿qué es HTML? + mi primera página).** Commit y push hechos (`af05b3f`). Archivo `web/index.html`.
  - Entré a un **trabajo nuevo** y tengo menos tiempo; la Fase 2 se me hizo muy larga → acordamos **sesiones cortas (~30 min)** que terminen con algo visible. Al empezar creí que seguía la Fase 3, pero ya estaba completa.
  - Repaso: `_humana` = hoja / nombres cortos = formulario ✅. Códigos: dije **200** para `/tickets/99` y **400 + `HTTPException`** para la lista vacía (probablemente cruzadas; la herramienta era correcta, el número es **404**) y no supe el del formulario mal llenado → **422** (`pydantic`, antes de entrar a la función). Tabla: **200 `[]`** lista sin coincidencias, **404** tu `if fila is None`, **422** formulario mal llenado, **500** nadie lo atrapó. **Cuarta sesión con este tema** → en la Fase 4 la página tendrá que **reaccionar** a estos códigos (buena práctica real).
  - Para qué: `/docs` es una herramienta de programador; la **página web** es el cliente de verdad (caja de texto + botón + panel con la bandeja). Tres piezas: **HTML** = esqueleto, **CSS** = ropa, **JavaScript** = músculos.
  - Instalé **Live Server**. Predije el puerto **5500** ✅ (el de mi lista de CORS). Sirve desde la raíz → `127.0.0.1:5500/web/index.html` ✅.
  - **Etiqueta** = caja con nombre: `<h1>…</h1>` (se abre, contenido, se cierra con `/`). `<!DOCTYPE html>` (primera línea, no se cierra) → `<html>` (envuelve todo) → `<head>` (información **sobre** la página; `<title>` = texto de la **pestaña**) + `<body>` (**lo que se ve**: `<h1>` título, `<p>` párrafo). La sangría no es obligatoria en HTML, pero muestra qué caja está dentro de cuál. Predije que `<title>` sale "arriba a la izquierda" ✅ (la pestaña).
  - `<h1>` a `<h6>` = niveles de título; `<h2>` para secciones (*Bandeja de revisión humana*). Predije "más pequeño que el `<h1>`" ✅. Live Server recarga al guardar (como `--reload`).
  - Error sin mensaje: otra vez **carpeta anidada** (`web\web\index.html`). Además quedaron **dos** `index.html`: el de `web/` vacío (0 bytes) y mi código en `web\web\` (la pestaña abierta) → Live Server mostraba la página **en blanco**. `ls` mostró los tamaños (0 vs. 267 bytes). Arreglo: `Move-Item ... -Force` + `Remove-Item web\web`. Lección: pasar el mouse sobre la pestaña muestra la **ruta completa**.

- **2026-12-12 — Fase 4, sesión 2 (formulario: `<textarea>` + `<button>`).** Commit y push hechos (`a415d05`). En `web/index.html`.
  - Repaso: `<head>` = "el título" / `<body>` = "los párrafos" → a medias: `<head>` = información **sobre** la página que **no se ve**; `<body>` = **todo lo que se ve**. `<title>` → dije "dentro de la página" ❌ (es la **pestaña**; en la sesión 1 lo había dicho bien). Formulario mal llenado → "no sé", y luego lo razoné: **422 por `pydantic`** ✅. Truco: **4-2-2 = formulario mal llenado**. Quedó pendiente responder quién lanza el **404** (mi `if fila is None` + `HTTPException`).
  - Para qué: `<textarea>` = caja de texto grande (como la casilla `texto` de `Ticket(BaseModel)`); `<button>` = el "Execute" de `/docs`. Agregué la sección `<h2>Nuevo ticket</h2>`.
  - **Atributo** = información extra **dentro** de la etiqueta de apertura, `nombre="valor"` (como `max_iter=1000`). `placeholder` = texto gris de ayuda que se borra al escribir. `<textarea></textarea>` va vacío (lo de adentro aparecería ya escrito).
  - Predicciones: "uno debajo del otro" ❌ → salieron **uno al lado del otro**. Cajas **de bloque** (`<h1>`, `<h2>`, `<p>`: ocupan toda la fila) vs. **en línea** (`<textarea>`, `<button>`: solo lo que necesitan). Analogía del cuaderno: un título ocupa su renglón; las palabras van una al lado de otra. Botón "no hace nada" ✅ (falta JavaScript).
  - Dije "no hemos tocado **Java**" → ojo: **Java y JavaScript son lenguajes distintos** (solo comparten el nombre por marketing). En el navegador corre **JavaScript**.
  - **`<br>`** = salto de línea (como `"\n"`), **no se cierra**. Predije que el botón bajaría ✅.

- **2026-12-15 — Fase 4, sesión 3 (tildes + primer CSS en archivo separado).** Archivos `web/index.html` y `web/estilos.css`.
  - Repaso **3 de 3** ✅: el **404** lo lanza **mi código** (el 422, `pydantic`); `<h2>` ocupa toda la fila; `placeholder` es un **atributo**.
  - **Tildes:** las había quitado del HTML (eso esconde el problema, no lo arregla). Agregué `<meta charset="UTF-8">` al inicio del `<head>` y las devolví. `charset` = la "tabla" para traducir números a letras; misma idea que `encoding="utf-8"` en la Fase 1. Predije que `<meta>` no se vería en la página ✅ (es un dato **sobre** la página).
  - **Pregunté yo** si no era mejor arquitectura separar el HTML del CSS → **sí** (separar responsabilidades): `index.html` = qué hay, `estilos.css` = cómo se ve, `app.js` (después) = qué hace. `app/main.py` junta formularios, carga de modelos y endpoints: manejable hoy; se puede dividir en la Fase 6.
  - Conectar: `<link rel="stylesheet" href="estilos.css">` en el `<head>` (parecido a un `import`; `href` se cuenta desde la carpeta de `index.html`).
  - **Regla de CSS** = selector (a quién) + `{ propiedad: valor; }`, con **punto y coma**. Usé `font-family`, `color`, `width` y `height` (`px` = píxeles).
  - Predicciones ✅ ✅ ✅: la letra del `body` cambia todos los textos (se **hereda**); el selector `h1` no afecta a los `<h2>`; con un `href` mal escrito la página se ve **sin estilos** (error silencioso).
  - Por mi cuenta puse varias fuentes: `Arial, Helvetica, sans-serif` = lista de **planes B**; usa la primera que exista en la computadora del usuario.
  - `<textarea>` y `<button>` **no heredan** la letra → `textarea, button { font-family: inherit; }` (la coma = "a los dos"). Predije que el cambio se notaría más en la caja; **falta confirmar el resultado**.

- **2026-12-19 — Fase 4, sesión 4 (primer JavaScript: el botón lee la caja).** Archivos `web/index.html` y `web/app.js`.
  - La regla `inherit` estaba en `estilos.css` ✅ (no confirmé qué cambió en la caja y el botón).
  - Repaso: selector / propiedad / valor ✅; herencia ✅; dije que `<link>` sirve "para las tildes" ❌ → eso es `<meta charset>`; **`<link>` conecta `estilos.css`** (como un `import`).
  - **`id`** = nombre único de una etiqueta para que JavaScript la encuentre (como el `id` de un ticket): `<textarea id="texto">`, `<button id="boton">`. Predije que algo cambiaría al verla ❌ → **no cambia nada visible**; es solo un nombre.
  - `web/app.js` creado en la carpeta correcta (sin carpeta anidada 👏). `alert("...")` = ventanita (como `print`, solo para probar). Conectar con `<script src="app.js"></script>`.
  - Predicciones ✅ ✅: el `alert` sale **una vez** al cargar (el script corre de arriba hacia abajo); con `src` mal escrito **no sale nada** (error silencioso, como el `href`). Los errores de JavaScript se ven en **F12 → Console** (la "terminal de `uvicorn`" del navegador).
  - Error: puse el `<script>` antes de **`<body>`** en vez de antes de **`</body>`** (con `/`). Con el `alert` funcionaba, pero al buscar `#texto` la caja aún no existiría (como usar una variable antes de crearla). Lo moví al final del `body`.
  - `const boton = document.getElementById("boton")` (variable + buscar por `id`; JavaScript distingue mayúsculas) y `boton.addEventListener("click", function () { ... })` = el código **espera** al clic, como un endpoint con `@app.post`. Bloques con **llaves `{ }`** y `;` al final. Predicciones ✅ ✅: nada al cargar, una ventanita por clic.
  - `<p id="resultado"></p>` vacío + `caja.value` (**leer** lo escrito, como `ticket.texto`) + `resultado.textContent = "Escribiste: " + texto` (**escribir**, como `fila.categoria = ...`). Las búsquedas van **fuera** de la función (una vez, como cargar los `.pkl`); `caja.value` va **dentro** (cambia en cada clic).
  - Predicciones ✅ ✅ ✅: sale debajo del botón, se **reemplaza** (no se agrega) y con la caja vacía sale `"Escribiste: "` **sin error**. Ojo: `""` es un `str` válido para `pydantic` → un ticket vacío llegaría al modelo y se guardaría. Atajarlo en la página con un `if` (pregunta para la próxima sesión).
  - Hoy acerté casi todas las predicciones.

- **2026-12-22 — Fase 4, sesión 5 (`if` para tickets vacíos + `fetch` a `POST /clasificar`).** Archivos `web/app.js` y `.vscode/settings.json`.
  - Repaso **5 de 5** ✅: `id` = para que JavaScript encuentre la etiqueta; `<script>` al final porque el navegador lee de arriba hacia abajo (arriba, `getElementById` volvería con `null`, el `None` de JavaScript); `.value` **lee** / `.textContent` **escribe**; errores en F12 → Console; un ticket `""` **pasa** `pydantic` y se guardaría como basura.
  - **`if` en JavaScript:** `if (condición) { ... }` (paréntesis + llaves), comparar con **`===`** (tres iguales) y `return;` para cortar la función. Por mi cuenta usé **`.trim()`** (= `.strip()` de Python) → también atrapa los tickets de **solo espacios** (mi predicción "no lo atrapa" valía para `=== ""` sin `trim`). Afinado: usar `texto.trim()` en vez de volver a leer `caja.value`. Los 3 casos funcionan.
  - **`fetch`** = la página hace el pedido (ella es ahora el cliente, en vez de `/docs`). Analogía del **beeper** del patio de comidas: **`async`** delante de `function` = "aquí voy a esperar"; **`await`** = "espera a que suene". Dos `await`: `fetch(...)` trae **el sobre** (código, encabezados) y `respuesta.json()` abre **la carta** (como `json.load`). `console.log` = `print` en la consola.
  - No podía abrir la consola: en laptops F12 suele necesitar **Fn + F12**, o **Ctrl + Shift + J**, o clic derecho → Inspeccionar. En la consola **no se escribe**: se escribe en la página y la consola se **lee**.
  - Sin `uvicorn` (predicción "se cae" ✅ a medias: la página sigue viva, se cae **ese clic**): `net::ERR_CONNECTION_REFUSED` (no hay nadie en la puerta 8000) y `Uncaught (in promise) TypeError: Failed to fetch` en `app.js:12:29` (línea 12, carácter 29; **`Uncaught`** = nadie lo atrapó). Ignorar lo que no es mío: `favicon.ico` 404 (el iconito de la pestaña) y `runtime.lastError` / `document-start.js` (extensiones del navegador). Igual que con los traceback: buscar la línea de **mi** archivo.
  - `GET /` con `uvicorn`: 200 y **el saludo en la consola** → primera conexión página → API, y prueba de que el **CORS** de la Fase 3 funciona. Predije "guarda y clasifica" ❌: `fetch` va solo a la puerta indicada, y `GET /` solo saluda.
  - **`POST /clasificar`:** `fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ texto: texto }) })`. El segundo dato es un **objeto** (el "diccionario" de JavaScript). `JSON.stringify` = `json.dump`. En `{ texto: texto }`: **izquierda** = nombre de la casilla de `Ticket(BaseModel)`; **derecha** = mi variable (la regla izquierda/derecha de la Fase 3).
  - **Headers** = **etiquetas por fuera** del sobre (el `body` es la carta): `Content-Type`, `Origin` (lo pone el navegador; lo usé con `curl.exe -H`), `Authorization` (tokens de inicio de sesión), `Accept-Language`; `access-control-allow-origin` va en la **respuesta**.
  - Predicciones: clasifica ✅, 200 ✅, aparece en `/tickets` ✅; `{ mensaje: texto }` → dije **421** + `pydantic` (es **422**; quién ✅).
  - **Bug sin mensaje:** 200 y el ticket guardado, pero **nada en la consola**, la caja vacía y sin `Escribiste:`. Causa: **Live Server vigila los archivos** y, al guardarse el ticket, `data/tickets.db` cambiaba → **recargaba la página** y la respuesta llegaba a una página que ya no existía. Con `GET /` no pasaba porque no guarda nada. Confirmado con ⚙️ → **"Conservar registro"**: apareció `{id: 5, ..., categoria: 'Billing and Payments', categoria_humana: null, …}` (ya es un **objeto de JavaScript**: claves sin comillas).
  - Arreglo: `.vscode/settings.json` (configuración del **proyecto**, se sube al repo) con `"liveServer.settings.ignoreFiles"` = las 4 de fábrica + **`"data/**"`** (escribir la lista **reemplaza** la de fábrica). Sin efecto hasta **reiniciar Live Server** (lee la configuración al arrancar, como `uvicorn` y los `.pkl`). Barra de estado de VS Code (franja inferior) → `Port : 5500` / `Go Live`, o **Ctrl + Shift + P** → `Live Server: Stop`.
  - "Go Live" desde la barra abre la **raíz** → como no hay `index.html` ahí, muestra la **lista de archivos** (se ven `data/` y `CLAUDE.md`) → en el despliegue (Fase 6) servir **solo `web/`**.
  - **Puerto** = puerta numerada del edificio `127.0.0.1`: 8000 `uvicorn`, 5500 Live Server, 80/443 web normal, 3000 React, 5432 PostgreSQL, 1433 SQL Server. "Address already in use" = puerta ocupada. CORS compara la dirección **con** el puerto.
  - Pregunté por **Laravel**: es **backend en PHP** (otro "mesero", como FastAPI), no frontend. Para este proyecto serían dos meseros y un lenguaje nuevo → sigo con HTML/JS → React; Laravel podría ser un proyecto aparte si el mercado de Guayaquil lo pide. `fetch`, JSON, códigos HTTP y CORS sirven en cualquier herramienta.

## Próximo paso
**Fase 4, sesión 6: mostrar el resultado en la página (no en la consola).** Sesión corta (~30 min).
- Antes: confirmar que el commit de la sesión 5 se subió (`git status`, `git log -1`).
- Repaso de 1 minuto: para qué sirven `async` y `await` (el beeper); por qué hay **dos** `await`; qué es un header vs. el `body`; por qué la página se recargaba sola y cómo se arregló.
- Para qué: el usuario no abre F12 → escribir en `resultado.textContent` la **categoría**, la **prioridad** y la **confianza** leyendo `datos.categoria`, `datos.prioridad`, `datos.confianza` (como `ticket.texto` o `fila.categoria`). Quitar la línea de `"Escribiste: "`.
- Después (de uno en uno): avisar si el ticket va a **revisión humana**; mostrar la confianza como **porcentaje**; y reaccionar si la API no responde o devuelve un error (`respuesta.ok`, los códigos 422 / 500 → mensaje amable en la página).
- Encender **las dos cosas**: `.venv\Scripts\Activate.ps1` → `uvicorn app.main:app --reload` **y** Live Server (abrir `web/index.html`, no la raíz).
- Predecir antes de ejecutar, **escribiendo la predicción antes**.
- Terminar con `git add → commit → push`.

> Al terminar cada sesión, actualiza la bitácora y el "Próximo paso" de este archivo (pídeme permiso antes).
