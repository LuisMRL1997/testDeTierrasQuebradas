# Tierras Quebradas — Test de afinidad, versión 2.1

Versión estática para abrir `index.html` en el navegador o publicar con GitHub Pages. No necesita dependencias, servidor, registro ni conexión a Internet.

## Cambios
- Versión 2.1: interpretación personalizada de la faceta predominante de la clase ganadora, con tratamiento de empates y aviso si la faceta más alta global pertenece a otra clase. Se mantienen las preguntas y la puntuación de la versión 2.
- Siete clases y catorce facetas: Virtud/Pecado, Orden/Caos, Vida/Muerte, Luz/Oscuridad, Disciplina/Severidad (Bárbaro), Ingenio/Codicia (Encantador) y Apertura/Dependencia (Místico).
- 28 preguntas situacionales, inspiradas en los temas del original y reescritas para el canon actual. Una respuesta por pregunta; preguntas y opciones se barajan al iniciar.
- 7 puntos a la faceta principal de cada respuesta. Cada faceta aparece 8 veces; máximo 56 por faceta y 112 por clase. La suma de ambas determina la afinidad. La suma de todos los puntos al finalizar es siempre 196. No se asigna una alineación moral.
- En empate, una pregunta adicional elige la clase principal sin alterar las puntuaciones. El Místico compite en las mismas condiciones que los otros seis tipos.
- Resultados con descripción de la personalidad, explicación de la magia y desglose de las 14 facetas. Los puntos indican afinidad dentro de este juego, no porcentajes ni medidas psicológicas validadas.
- Diseño nuevo adaptable a móviles, con nombre opcional, barra de avance y navegación hacia atrás.

## Publicar en el repositorio original
1. Haz una copia de seguridad o crea una rama si quieres revisar primero.
2. Sustituye `index.html`, `styles.css` y `script.js` por los archivos de esta versión, en la raíz de tu repositorio `testDeTierrasQuebradas`.
3. Confirma los cambios (commit) en la rama que publica GitHub Pages (normalmente `main`).
4. Comprueba el despliegue de Pages en Settings > Pages o Actions.

## Editar las preguntas
El arreglo `questions` de `script.js` contiene las preguntas y opciones. Cada opción tiene una clave y un texto. Las claves están documentadas en el código. `validateQuestions()` verifica que las 14 facetas aparezcan el mismo número de veces; si se cambian las cantidades, ajusta también el máximo y los textos informativos. La igualdad de oportunidades de puntuación no garantiza que las siete clases sean igual de frecuentes entre participantes reales: conviene probar con amigos y ajustar la redacción a partir de sus respuestas.
