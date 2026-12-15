'use strict';

// Las claves de las facetas se usan tanto en las preguntas como en los resultados.
const classes = [
  { id:'A', name:'Arúspice', energy:'Radiancia', trait:'Empatía', color:'#e9c65e',
    facets:[['Virtud','Compasión, sensibilidad, generosidad, comprensión y afecto.'],['Pecado','Susceptibilidad, resentimiento, rencor y tendencia a tomarse las cosas personalmente.']],
    personality:'Los Arúspices se caracterizan por su sensibilidad hacia los sentimientos de los demás. Suelen ser afectuosos, comprensivos y atentos, aunque también pueden ser susceptibles, sobreprotectores o guardar rencor cuando se sienten heridos.',
    magic:'La Radiancia permite sanar heridas, aliviar el dolor, estimular la flora y potenciar otras magias. Su vertiente del Pecado convierte el sufrimiento, la sangre y la carne en instrumentos de poder. El abuso de la Radiancia puede quemar al propio Mago.',
    tie:'Que las personas que me importan se sientan acompañadas y comprendidas.' },
  { id:'C', name:'Conjurador', energy:'Barión', trait:'Adaptabilidad', color:'#f1a06c',
    facets:[['Orden','Curiosidad, pragmatismo, flexibilidad, autosuficiencia y capacidad resolutiva.'],['Caos','Irritabilidad, impaciencia, individualismo, orgullo y poca diplomacia.']],
    personality:'Los Conjuradores son curiosos, prácticos e improvisadores. Les gusta entender cómo funcionan las cosas y encontrar soluciones por su cuenta. Su independencia puede volverlos impacientes, poco diplomáticos o difíciles a la hora de trabajar en equipo.',
    magic:'El Barión permite conjurar manifestaciones elementales y familiares, y desarrollar disciplinas como la Normalidad, capaz de neutralizar magia. El Caos introduce elementos antinaturales, deformaciones y destrucción. El abuso del Barión puede causar fatiga, dolores de cabeza y mareos.',
    tie:'Encontrar una solución práctica, aunque tenga que improvisar sobre la marcha.' },
  { id:'E', name:'Evocador', energy:'Éter', trait:'Integridad', color:'#77d9b0',
    facets:[['Vida','Honestidad, lealtad, responsabilidad, compromiso y firmeza de principios.'],['Muerte','Terquedad, dogmatismo, inflexibilidad y tendencia a imponer las propias convicciones.']],
    personality:'Los Evocadores valoran la palabra dada, la lealtad y la coherencia con sus principios. Son personas en las que suele poder confiarse, aunque su firmeza puede transformarse en terquedad o en una necesidad de imponer su manera de ver las cosas.',
    magic:'El Éter permite levantar barreras, preservar la vida sin sanar heridas y establecer conexiones espirituales con otros seres. Los Nigromantes pervierten estas facultades mediante la dominación, la posesión y la reanimación de cadáveres. El abuso del Éter provoca frío y entumecimiento.',
    tie:'Mantener mi palabra y actuar de acuerdo con mis principios.' },
  { id:'R', name:'Arcanista', energy:'Energía Arcana', trait:'Ambición', color:'#91b8ff',
    facets:[['Luz','Esperanza, ingenio, astucia, previsión y confianza en el futuro.'],['Oscuridad','Inconformismo, sobreanálisis, preocupación por el futuro y necesidad de controlar las circunstancias.']],
    personality:'Los Arcanistas se caracterizan por su ambición, ingenio y capacidad de anticipación. Les gusta imaginar posibilidades y planificar el futuro. Esa misma inquietud puede hacer que les cueste aceptar los imprevistos o dejar de pensar en lo que pudo haber sido.',
    magic:'La Energía Arcana permite la telequinesis, la levitación, la teleportación y la manipulación del espacio-tiempo. La Oscuridad permite consumir energía ajena para alcanzar un poder extraordinario y alterar la realidad. El uso excesivo de la Energía Arcana puede privar temporalmente al Mago de sus sentidos.',
    tie:'Imaginar lo que podría conseguir y encontrar una manera de hacerlo realidad.' },
  { id:'B', name:'Bárbaro', energy:'Aura', trait:'Esfuerzo', color:'#e3ae72',
    facets:[['Disciplina','Disciplina, perseverancia, resiliencia, dedicación y afán de superación.'],['Severidad','Exigencia excesiva, severidad, competitividad y dificultad para descansar.']],
    personality:'Los Bárbaros valoran el mérito, la disciplina y el esfuerzo personal. Son perseverantes y suelen afrontar los obstáculos con determinación. A veces pueden exigirse demasiado, juzgar el esfuerzo ajeno o sentirse culpables al descansar.',
    magic:'Los Bárbaros utilizan el Aura para superar las capacidades físicas naturales, fortaleciendo su cuerpo, sus gritos y su presencia. Su poder nace del entrenamiento y puede emplearse para proteger a otros o para conquistar. El Aura se agota rápidamente con el esfuerzo.',
    tie:'Superarme mediante la constancia, incluso cuando el camino es difícil.' },
  { id:'N', name:'Encantador', energy:'Aura', trait:'Iniciativa', color:'#f1d392',
    facets:[['Ingenio','Proactividad, creatividad, eficiencia, iniciativa y colaboración práctica.'],['Codicia','Materialismo, superficialidad, vanidad, oportunismo y apego a la comodidad o al estatus.']],
    personality:'Los Encantadores suelen ser proactivos, ingeniosos y eficientes. Les gusta aprovechar herramientas, organizar proyectos y convertir ideas en resultados. Pueden dar demasiado peso a las apariencias, al éxito material o a la utilidad de las cosas y las relaciones.',
    magic:'Los Encantadores emplean el Aura para potenciar su ingenio y conferir facultades mágicas a objetos, armas, armaduras y máquinas. Sus dispositivos dependen de su Aura, y la obsesión tecnológica puede hacerles perder de vista lo humano.',
    tie:'Tomar la iniciativa y encontrar una manera más eficiente de obtener resultados.' },
  { id:'M', name:'Místico', energy:'Eco', trait:'Sociabilidad', color:'#c8abf7',
    facets:[['Apertura','Entusiasmo, apertura mental, tolerancia, receptividad y sociabilidad.'],['Dependencia','Ingenuidad, inseguridad, envidia, complacencia y necesidad de aprobación.']],
    personality:'Los Místicos disfrutan conociendo a otras personas y descubriendo nuevas perspectivas. Suelen ser abiertos, entusiastas y receptivos. Su necesidad de pertenecer puede llevarlos a compararse demasiado, dejarse influir o buscar la aprobación de los demás.',
    magic:'El Eco permite reproducir las facultades de otros Magos mediante los vínculos que establecen con ellos. Imitar un poder no equivale a dominarlo: el Místico debe aprender a utilizarlo. Una expresión corrompida del Eco permite apropiarse de poderes e identidades ajenas.',
    tie:'Conocer a otras personas, aprender de ellas y sentir que formo parte de algo.' }
];

// Cada respuesta concede 7 puntos a una faceta. A=Arúspice, C=Conjurador,
// E=Evocador, R=Arcanista, B=Bárbaro, N=Encantador, M=Místico.
// + = fortalezas; - = defectos. Cada clave aparece exactamente ocho veces.
// Los identificadores no se muestran mientras se responde el test.
const questions = [
  { text:'Cuando tienes un desacuerdo con un amigo, ¿qué te sale hacer primero?', options:[
    ['A+','Intento comprender cómo se siente antes de discutir lo ocurrido.'],['C+','Busco una solución práctica que nos permita dejar atrás el problema.'],['E+','Procuro ser sincero y decir lo que considero justo, aunque resulte incómodo.'],['R+','Analizo lo que pasó y pienso en la mejor manera de abordar la conversación.']]},
  { text:'¿Qué suele frustrarte más cuando algo sale mal?', options:[
    ['C-','Que alguien complique una situación que podría resolverse fácilmente.'],['E-','Que otros no respeten un compromiso o cambien las reglas a conveniencia.'],['R-','Que las cosas no sucedan como había previsto, incluso si puedo solucionarlas.'],['B-','Sentir que no me esforcé lo suficiente y que debería haber hecho más.']]},
  { text:'Cuando trabajas en equipo, ¿qué papel te resulta más natural?', options:[
    ['E+','Me aseguro de cumplir lo acordado y de que podamos confiar unos en otros.'],['R+','Pienso en los próximos pasos y en cómo anticiparnos a posibles problemas.'],['B+','Me concentro en sacar adelante las tareas, incluso las más difíciles.'],['N+','Tomo la iniciativa y organizo los recursos para facilitarle el trabajo al grupo.']]},
  { text:'¿Qué te cuesta más dejar de hacer, incluso cuando sabes que no te conviene?', options:[
    ['R-','Darle vueltas a un error y pensar en cómo podría haberlo evitado.'],['B-','Seguir trabajando aunque ya necesite descansar.'],['N-','Comparar lo que tengo o lo que he conseguido con lo que muestran otros.'],['M-','Preguntarme si los demás están contentos conmigo o si les caigo bien.']]},
  { text:'¿Qué te atrae más de comenzar un nuevo proyecto?', options:[
    ['B+','El reto de mejorar mis habilidades y demostrarme que soy capaz.'],['N+','La oportunidad de convertir una idea útil en algo que funcione.'],['M+','Conocer a otras personas y aprender de sus experiencias.'],['A+','La posibilidad de hacer algo que beneficie a alguien que me importa.']]},
  { text:'¿Qué situación te resulta más incómoda en un grupo?', options:[
    ['N-','Sentir que mi aportación pasa desapercibida pese a los buenos resultados.'],['M-','No saber si realmente me consideran parte del grupo.'],['A-','Que alguien haga un comentario que me hiere, aunque diga que no fue su intención.'],['C-','Tener que depender de personas que no trabajan a mi ritmo.']]},
  { text:'¿Qué valoras especialmente en una amistad?', options:[
    ['M+','Poder compartir experiencias y descubrir cosas nuevas juntos.'],['A+','Sentirme comprendido y poder expresar mis sentimientos con confianza.'],['C+','La facilidad de convivir sin complicaciones ni exigencias innecesarias.'],['E+','La confianza de saber que la otra persona cumplirá su palabra.']]},
  { text:'¿Qué tendencia reconoces más en ti durante una discusión?', options:[
    ['A-','Me cuesta separar lo que me dijeron de lo que siento por esa persona.'],['C-','Pierdo la paciencia cuando la conversación se alarga sin resolver nada.'],['E-','Me cuesta ceder cuando estoy convencido de que tengo razón.'],['R-','Empiezo a preparar mentalmente todos los argumentos y posibles respuestas.']]},
  { text:'Un plan importante cambia a última hora. ¿Cómo reaccionas normalmente?', options:[
    ['C+','Improviso otra solución con lo que tengo a mano.'],['E+','Me aseguro de respetar los compromisos que ya asumí.'],['R+','Reorganizo el plan teniendo en cuenta sus consecuencias futuras.'],['B+','Sigo adelante con determinación, aunque ahora requiera más esfuerzo.']]},
  { text:'¿Qué puede hacer que te exijas demasiado?', options:[
    ['E-','Sentir que debo cumplir una norma o promesa incluso cuando ya no es razonable.'],['R-','Imaginar que todo podría salir mal si no controlo cada detalle.'],['B-','Pensar que descansar es perder el tiempo cuando aún puedo trabajar.'],['N-','Querer que mis resultados sean visibles y destaquen frente a los demás.']]},
  { text:'¿Qué te produce más satisfacción al aprender algo nuevo?', options:[
    ['R+','Descubrir posibilidades que antes no había imaginado.'],['B+','Comprobar cuánto he mejorado gracias a la práctica.'],['N+','Encontrar una forma de aplicar lo aprendido para hacer las cosas mejor.'],['M+','Intercambiar ideas y descubrir cómo lo hacen otras personas.']]},
  { text:'¿Qué defecto te resulta más familiar cuando te comparas con otras personas?', options:[
    ['B-','Juzgar cuánto se esfuerzan los demás en relación con lo que hago yo.'],['N-','Dar demasiado valor a lo que tienen, ganan o muestran.'],['M-','Querer parecerme a alguien que admiro hasta perder de vista mis preferencias.'],['A-','Sentir que no me valoran o no me corresponden con el mismo afecto.']]},
  { text:'Un amigo necesita ayuda con algo difícil. ¿Qué te nace hacer?', options:[
    ['N+','Ofrecerle una herramienta o una forma más eficiente de resolverlo.'],['M+','Acompañarlo y buscar juntos a alguien que pueda aportar otra perspectiva.'],['A+','Escucharlo y estar pendiente de cómo se siente.'],['C+','Investigar el problema y probar soluciones hasta encontrar una que funcione.']]},
  { text:'Cuando alguien te decepciona, ¿qué te cuesta más?', options:[
    ['M-','No cambiar mi forma de actuar para recuperar su aprobación.'],['A-','Dejar atrás el daño emocional que me causó.'],['C-','Ocultar mi irritación si considero que todo era evitable.'],['E-','Volver a confiar después de que haya incumplido algo importante.']]},
  { text:'¿Qué tipo de cumplido te hace más ilusión?', options:[
    ['A+','Que soy una persona atenta y comprensiva.'],['C+','Que sé resolver problemas incluso cuando nadie tiene un plan.'],['E+','Que soy alguien en quien se puede confiar.'],['R+','Que tengo ideas originales y sé anticiparme a las cosas.']]},
  { text:'¿Cuál de estas reacciones tienes más cuando alguien cuestiona tu manera de hacer algo?', options:[
    ['C-','Me impaciento si creo que su propuesta es poco práctica.'],['E-','Defiendo mi postura incluso cuando podría flexibilizarla.'],['R-','Me cuesta abandonar un plan que ya había pensado detenidamente.'],['B-','Me molesta que no se valore el esfuerzo que he invertido.']]},
  { text:'Si tienes una tarde libre y ganas de hacer algo productivo, ¿qué eliges?', options:[
    ['E+','Terminar algo que prometí hacer, para cumplir con mi palabra.'],['R+','Explorar ideas o preparar planes para un objetivo futuro.'],['B+','Practicar una habilidad que quiero mejorar.'],['N+','Probar una herramienta o iniciar algo útil que llevo tiempo posponiendo.']]},
  { text:'¿Qué te cuesta más aceptar de ti cuando las cosas no salen como quieres?', options:[
    ['R-','Que algunas circunstancias quedan fuera de mi control.'],['B-','Que no siempre puedo resolverlo todo esforzándome más.'],['N-','Que los resultados no siempre se traducen en reconocimiento o beneficios.'],['M-','Que no siempre voy a gustarle a todo el mundo.']]},
  { text:'¿Qué te hace sentir más orgulloso al recordar una experiencia?', options:[
    ['B+','Haber perseverado pese a lo difícil que fue.'],['N+','Haber tomado la iniciativa y conseguido que una idea funcionara.'],['M+','Haber conocido a gente que amplió mi manera de ver el mundo.'],['A+','Haber contribuido al bienestar de alguien.']]},
  { text:'¿Qué te puede llevar a tomar una decisión precipitada?', options:[
    ['N-','Una oportunidad atractiva que promete ventajas inmediatas.'],['M-','El entusiasmo de alguien a quien admiro o el deseo de encajar.'],['A-','Sentirme herido por lo que acaba de suceder.'],['C-','La impaciencia por terminar con un problema que se está alargando.']]},
  { text:'Al conocer a alguien con una forma de pensar muy distinta a la tuya, ¿qué haces?', options:[
    ['M+','Me interesa conocer su perspectiva y descubrir qué podemos compartir.'],['A+','Intento comprender las experiencias y sentimientos detrás de sus opiniones.'],['C+','Me adapto a la situación y busco maneras de entendernos en la práctica.'],['E+','Procuro tratarlo con respeto sin renunciar a mis principios.']]},
  { text:'En un conflicto, ¿qué crítica podrías recibir de alguien cercano?', options:[
    ['A-','Que a veces me tomo sus palabras demasiado a pecho.'],['C-','Que puedo ser demasiado brusco al intentar resolver las cosas.'],['E-','Que me cuesta admitir otras maneras válidas de pensar.'],['R-','Que intento prever o dirigir demasiado lo que va a suceder.']]},
  { text:'Ante una tarea nueva para la que nadie tiene instrucciones claras, ¿qué haces?', options:[
    ['C+','Experimento con distintas soluciones hasta descubrir qué funciona.'],['E+','Aclaro qué responsabilidad corresponde a cada persona.'],['R+','Estudio los riesgos y preparo una estrategia.'],['B+','Empiezo a practicar y persevero hasta dominarla.']]},
  { text:'¿Qué pensamiento suele aparecer cuando alguien consigue algo antes que tú?', options:[
    ['E-','Me cuesta celebrarlo si considero que no siguió las mismas reglas.'],['R-','Repaso mis decisiones para entender por qué no llegué antes.'],['B-','Me pregunto si yo debería trabajar todavía más.'],['N-','Me fijo demasiado en las ventajas o el reconocimiento que obtuvo.']]},
  { text:'Si pudieras mejorar algo de tu vida durante el próximo año, ¿qué te motiva más?', options:[
    ['R+','Tener nuevos objetivos y avanzar hacia el futuro que imagino.'],['B+','Ser más constante y dominar algo que me resulta difícil.'],['N+','Poner en marcha un proyecto propio y aprovechar mejor mis recursos.'],['M+','Ampliar mi círculo, vivir nuevas experiencias y conocer otras perspectivas.']]},
  { text:'¿Qué te cuesta más moderar en tu vida cotidiana?', options:[
    ['B-','Las ganas de seguir haciendo cosas cuando debería descansar.'],['N-','El interés por tener lo último o por cuidar mi imagen.'],['M-','La tendencia a aceptar planes que no me apetecen para no quedar fuera.'],['A-','La preocupación por cómo se sienten otros o por lo que piensan de mí.']]},
  { text:'Cuando una persona cercana emprende algo nuevo, ¿cómo sueles apoyarla?', options:[
    ['N+','Le propongo recursos, contactos o herramientas que puedan facilitarle el camino.'],['M+','Me entusiasmo con su idea y me interesa aprender algo de su experiencia.'],['A+','La animo y procuro que se sienta acompañada en sus dificultades.'],['C+','La ayudo a encontrar soluciones concretas a los problemas que surjan.']]},
  { text:'¿Qué te cuesta más hacer al terminar una etapa importante?', options:[
    ['M-','Dejar de buscar la aceptación de las personas con las que compartí esa etapa.'],['A-','Soltar el apego emocional y los resentimientos que puedan haber quedado.'],['C-','Tener paciencia con los trámites o complicaciones que aún faltan por resolver.'],['E-','Aceptar que algunos compromisos ya no tienen sentido y deben cambiar.']]}
];

const $ = id => document.getElementById(id);
const pointsPerAnswer = 7;
const maxFacet = 56;
const maxClass = maxFacet * 2;
let answers = [], order = [], optionOrder = [], position = 0, playerName = '';
let tieScores = null, tied = [];

function shuffle(values) {
  const arr = [...values];
  for (let i=arr.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [arr[i],arr[j]]=[arr[j],arr[i]]; }
  return arr;
}
function calculateScores(selected) {
  const scores = Object.fromEntries(classes.flatMap(c=>[[c.id+'+',0],[c.id+'-',0]]));
  for (const key of selected) {
    if (!Object.hasOwn(scores,key)) throw new Error('Faceta desconocida: '+key);
    scores[key] += pointsPerAnswer;
  }
  return scores;
}
function rankClasses(scores) {
  return classes.map(c=>({ ...c, positive:scores[c.id+'+'], negative:scores[c.id+'-'], total:scores[c.id+'+']+scores[c.id+'-'] })).sort((a,b)=>b.total-a.total);
}
function showScreen(id) {
  for (const screen of document.querySelectorAll('.screen')) screen.hidden=screen.id!==id;
  window.scrollTo(0,0);
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
function start() {
  playerName=$('name').value.trim();
  answers=Array(questions.length).fill(null); position=0;
  order=shuffle(questions.map((_,i)=>i));
  optionOrder=questions.map(q=>shuffle(q.options));
  $('quiz-title').textContent=playerName?`Tu afinidad, ${playerName}`:'Tu afinidad mágica';
  renderQuestion(); showScreen('quiz-container');
}
function renderQuestion() {
  const index=order[position], q=questions[index];
  const field=$('question'); field.replaceChildren();
  const legend=document.createElement('legend'); legend.textContent=q.text; field.append(legend);
  for (const [key,label] of optionOrder[index]) {
    const item=document.createElement('label'); item.className='option';
    const radio=document.createElement('input'); radio.type='radio'; radio.name='answer'; radio.value=key; radio.checked=answers[index]===key;
    const text=document.createElement('span'); text.textContent=label; item.append(radio,text); field.append(item);
    radio.addEventListener('change',()=>{answers[index]=key; updateProgress(); $('submit-btn').disabled=false;});
  }
  $('back-btn').disabled=position===0;
  $('submit-btn').disabled=answers[index]===null;
  $('submit-btn').textContent=position===questions.length-1?'Ver mi resultado':'Siguiente';
  $('question-index').textContent=`Pregunta ${position+1} de ${questions.length}`;
  updateProgress();
}
function updateProgress() {
  const n=answers.filter(Boolean).length; $('progress').value=n;
  $('progress-text').textContent=`${n} de ${questions.length} respondidas`;
}
function finish() {
  if(answers.some(a=>a===null)) return;
  const scores=calculateScores(answers), rank=rankClasses(scores);
  tied=rank.filter(c=>c.total===rank[0].total);
  if(tied.length===1) { renderResult(scores,tied[0].id); return; }
  tieScores=scores; const field=$('tie-options'); field.replaceChildren();
  const legend=document.createElement('legend'); legend.textContent='¿Qué es lo que más te impulsa?'; field.append(legend);
  for(const c of shuffle(tied)) {
    const label=document.createElement('label'); label.className='option';
    const input=document.createElement('input'); input.type='radio'; input.name='tie'; input.value=c.id;
    const span=document.createElement('span'); span.textContent=c.tie; label.append(input,span); field.append(label);
    input.addEventListener('change',()=>{$('tie-submit').disabled=false;});
  }
  $('tie-submit').disabled=true; showScreen('tie-container');
}
// Interpretaciones recreativas de las facetas; no son diagnósticos ni juicios morales.
const facetProfiles = {
  'A+':'Tus respuestas reflejan una inclinación a comprender cómo se sienten los demás, expresar afecto y ofrecer apoyo. Tiendes a valorar el bienestar de las personas que te importan y a tener en cuenta sus sentimientos al tomar decisiones.',
  'A-':'Tus respuestas reflejan una sensibilidad especial a lo que sucede en tus relaciones. Es posible que te tomes algunas cosas personalmente, que te cueste olvidar una ofensa o que te afecte mucho la falta de reciprocidad. Esa sensibilidad también puede hacer que te preocupes demasiado por quienes quieres.',
  'C+':'Tus respuestas reflejan una actitud práctica y flexible. Prefieres encontrar soluciones a quedarte lamentando los problemas, disfrutas aprendiendo cómo funcionan las cosas y sabes improvisar cuando las circunstancias cambian.',
  'C-':'Tus respuestas apuntan a una preferencia por resolver las cosas a tu manera. Puedes frustrarte cuando otros complican lo que consideras sencillo, cuando debes depender de ellos o cuando las cosas avanzan demasiado despacio. A veces tu franqueza puede parecer poca diplomacia.',
  'E+':'Tus respuestas reflejan que das importancia a la honestidad, la lealtad y la palabra dada. Procuras cumplir tus compromisos y actuar conforme a tus principios, incluso cuando hacerlo resulta incómodo.',
  'E-':'Tus respuestas apuntan a convicciones firmes y a una fuerte necesidad de coherencia. Puede costarte ceder cuando crees tener razón, aceptar opiniones contrarias o tolerar que otros no respeten lo que consideras correcto.',
  'R+':'Tus respuestas reflejan una inclinación a imaginar posibilidades, anticiparte a los acontecimientos y buscar maneras de alcanzar tus objetivos. El ingenio, la esperanza y la confianza en que las cosas pueden mejorar forman parte de esta afinidad.',
  'R-':'Tus respuestas reflejan una tendencia al sobreanálisis, a darle vueltas a lo que pudo haber sido y a preocuparte por lo que podría salir mal. Puede que te cueste aceptar la incertidumbre o renunciar al control de circunstancias que no dependen de ti, algo que a veces genera inquietud o ansiedad. Esta faceta representa el lado inconformista y controlador de los Arcanistas, no la maldad ni un diagnóstico de ansiedad.',
  'B+':'Tus respuestas reflejan que valoras el mérito, la constancia y la superación personal. Prefieres ganarte tus logros mediante el esfuerzo y seguir adelante incluso cuando el camino resulta difícil.',
  'B-':'Tus respuestas apuntan a una gran exigencia hacia ti y hacia los demás. Puede costarte descansar sin sentir culpa, aceptar atajos o reconocer que no todo logro exige sacrificio. A veces corres el riesgo de medir el mérito únicamente por el esfuerzo.',
  'N+':'Tus respuestas reflejan iniciativa, creatividad y una inclinación a encontrar maneras más eficientes de hacer las cosas. Te gusta convertir ideas en resultados, aprovechar los recursos disponibles y facilitar el trabajo de los demás con soluciones prácticas.',
  'N-':'Tus respuestas apuntan a una especial atención al éxito, las comodidades, las apariencias o el reconocimiento. Puedes dar más importancia de la deseada al estatus, a las posesiones o a la utilidad de las cosas y las relaciones. La afinidad no significa que seas una persona codiciosa.',
  'M+':'Tus respuestas reflejan curiosidad por otras personas y sus formas de ver el mundo. Tiendes a ser receptivo a nuevas ideas, disfrutar de la compañía y encontrar valor en aprender de aquellos con quienes estableces vínculos.',
  'M-':'Tus respuestas apuntan a una necesidad de sentirte aceptado y de formar parte de la vida de otras personas. Puede costarte evitar comparaciones, defender tu criterio frente a quienes admiras o dejar de buscar su aprobación. Esta faceta también recoge la inseguridad y la envidia que pueden surgir de esos vínculos.'
};

function renderFacetSummary(winner, rank) {
  const values = [winner.positive, winner.negative];
  const max = Math.max(...values);
  const indexes = [0,1].filter(i => values[i] === max);
  const entries = indexes.map(i => `<div class="profile-entry"><h3>${winner.facets[i][0]} <span>${values[i]} pts.</span></h3><p>${facetProfiles[winner.id+(i===0?'+':'-')]}</p></div>`).join('');
  const all = rank.flatMap(c => c.facets.map((f,i)=>({name:f[0], mage:c.name, id:c.id, points:i?c.negative:c.positive})));
  const globalMax = Math.max(...all.map(f=>f.points));
  const globalLeaders = all.filter(f=>f.points===globalMax);
  const extra = globalMax > max ? `<p class="overall-facet small muted">En el conjunto del test, ${globalLeaders.length===1?'la faceta con más puntos es':'las facetas con más puntos son'} ${globalLeaders.map(f=>`<strong>${f.name} (${f.mage})</strong>`).join(' y ')} · ${globalMax} pts. Tu clase principal se determina por la suma de sus dos facetas.</p>` : '';
  return `<section class="profile-summary" style="--class-color:${winner.color}" aria-labelledby="facet-title"><p class="eyebrow">Tu perfil de afinidad</p><h2 id="facet-title">${indexes.length===2?'Tus facetas están equilibradas':'Tu faceta predominante: '+winner.facets[indexes[0]][0]}</h2><p class="small muted">${indexes.length===2?'Ambas facetas de tu clase obtuvieron la misma puntuación.':'Es la faceta con más puntos dentro de tu clase principal.'}</p>${entries}${extra}<p class="small muted profile-note">Interpretación recreativa de tus respuestas, no una evaluación psicológica ni un juicio moral.</p></section>`;
}

function renderResult(scores,winnerId) {
  const rank=rankClasses(scores).sort((a,b)=>b.total-a.total || Number(b.id===winnerId)-Number(a.id===winnerId));
  const winner=rank.find(c=>c.id===winnerId);
  $('result').innerHTML=`<div class="result-head" style="--class-color:${winner.color}"><p class="eyebrow">Tu afinidad principal · ${winner.energy}</p><h1>${playerName?escapeHTML(playerName)+', e':'E'}res ${winner.name}</h1><p class="muted">Rasgo fundamental: ${winner.trait} · ${winner.total} puntos</p></div><div class="result-info"><h2>Tu personalidad</h2><p>${winner.personality}</p>${renderFacetSummary(winner,rank)}<h2>Tu magia</h2><p>${winner.magic}</p></div>${tied.length>1?'<p class="tie-note">Hubo un empate en la primera posición. Tu respuesta adicional decidió la afinidad principal, sin modificar los puntos.</p>':''}`;
  $('scoreContainer').innerHTML=rank.map(c=>`<article class="score-card" style="--class-color:${c.color}"><div class="score-head"><h3>${c.name} <span class="small muted">· ${c.trait}</span></h3><strong>${c.total} pts.</strong></div><div class="bar" role="img" aria-label="${c.total} de ${maxClass} puntos posibles"><span style="width:${100*c.positive/maxClass}%"></span><span class="negative" style="width:${100*c.negative/maxClass}%"></span></div>${c.facets.map((f,i)=>`<div class="facet"><b>${f[0]}</b><span>${i?c.negative:c.positive} pts.</span><p>${f[1]}</p></div>`).join('')}</article>`).join('');
  showScreen('result-container');
}

// Comprobación estructural para que editar preguntas no introduzca sesgos de puntuación.
function validateQuestions() {
  const exposures=Object.fromEntries(classes.flatMap(c=>[[c.id+'+',0],[c.id+'-',0]]));
  for (const q of questions) {
    if(q.options.length!==4 || new Set(q.options.map(([k])=>k[0])).size!==4) throw new Error('Opciones repetidas o incompletas: '+q.text);
    for (const [key,text] of q.options) {
      if(!Object.hasOwn(exposures,key) || !text.trim()) throw new Error('Opción inválida');
      exposures[key]++;
    }
  }
  if(questions.length!==28 || Object.values(exposures).some(n=>n!==8)) throw new Error('Distribución de preguntas desequilibrada: '+JSON.stringify(exposures));
  return exposures;
}
validateQuestions();
$('class-preview').innerHTML=classes.map(c=>`<span class="chip" style="--class-color:${c.color}"><span class="dot" aria-hidden="true"></span>${c.name}</span>`).join('');
$('welcome-form').addEventListener('submit',e=>{e.preventDefault();start();});
$('quiz-form').addEventListener('submit',e=>{e.preventDefault();if(answers[order[position]]===null)return;if(position===questions.length-1)finish();else{position++;renderQuestion();window.scrollTo(0,0);}});
$('back-btn').addEventListener('click',()=>{if(position>0){position--;renderQuestion();window.scrollTo(0,0);}});
$('tie-back').addEventListener('click',()=>{renderQuestion();showScreen('quiz-container');});
$('tie-form').addEventListener('submit',e=>{e.preventDefault();const choice=new FormData(e.target).get('tie');if(tied.some(c=>c.id===choice))renderResult(tieScores,choice);});
$('restart-btn').addEventListener('click',()=>{answers=[];order=[];optionOrder=[];tied=[];tieScores=null;position=0;$('name').value='';showScreen('welcome-container');});
