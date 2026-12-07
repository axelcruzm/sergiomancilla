/* Editar aquí las fuentes, registros y métricas. No introducir cifras sin referencia. */
window.NAUCALPAN = {
  media: { portrait: './assets/images/sergio.png', reel: './assets/video/torres-satelite.mp4', logo: './assets/images/tom-logo.svg' },
  sources: [
    {title:'Resultados electorales',detail:'Incorporar los resultados oficiales, año, cargo y enlace de consulta.',url:'',person:'',excerpt:''},
    {title:'Parque Naucalli',detail:'Incorporar el documento o registro de la intervención y sus responsables.',url:'',person:'',excerpt:''},
    {title:'Torres de Satélite',detail:'Incorporar evidencia documental y material audiovisual autorizado.',url:'',person:'',excerpt:''},
    {title:'Pozo Artesanos',detail:'Incorporar ficha técnica, fechas, responsables y evidencia documental.',url:'',person:'',excerpt:''},
    {title:'Fuente monumental · Parque Naucalli',detail:'Incorporar ficha de la obra y fuentes verificables.',url:'',person:'',excerpt:''}
  ],
  competition: [
    {title:'Sergio Mancilla Jr.',description:'Ficha de trayectoria, cargos y actividad pública.',source:0},
    {title:'Otros actores',description:'Completar nombres, cargos y actividad pública con la matriz original.',source:0},
    {title:'Contexto partidista',description:'Separar información de partidos, instituciones y personas.',source:0}
  ],
  foda: [
    {letter:'F',title:'Fortalezas',items:['Trayectoria electoral: verificar las dos elecciones mencionadas en el brief.','Reputación pública: documentar indicadores y fuentes.']},
    {letter:'O',title:'Oportunidades',items:['Documentación de recorridos y encuentros vecinales.','Registro verificable de proyectos y obras.']},
    {letter:'D',title:'Debilidades',items:['Diferenciar claramente la trayectoria de Sergio Mancilla Jr. y Sr.','Separar hechos comprobados de interpretaciones.']},
    {letter:'A',title:'Amenazas',items:['Contexto y antecedentes partidistas.','Riesgo de confusión entre actores y atribuciones.']}
  ],
  metricNames:['Menciones','Alcance','Interacciones','Publicaciones','Variación de menciones','Fuentes identificadas','Registros verificados','Consultas documentales','Temas registrados'],
  // Cada registro: {period:'7',filter:'partido',values:[...9 valores],source:'Referencia verificable'}
  metrics: [],
  deliverables:[{num:'04',title:'Recorridos',detail:'Registro mensual de recorridos y materiales correspondientes.'},{num:'08',title:'Cortes',detail:'Piezas audiovisuales mensuales.'},{num:'01',title:'Repositorio documental',detail:'Organización de fuentes y registros consultables.'},{num:'01',title:'Tablero',detail:'Seguimiento de indicadores con referencias verificables.'}]
};
