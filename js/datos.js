const PERFIL = {
  nombre: "Samuel Isaac López Núñez",
  rol: "Estudiante de desarrollo de software en la Universidad Don Bosco",
  titular: "Construyo aplicaciones web y de escritorio y las dejo funcionando.",
  resumen: "Estos son los proyectos que desarrollé en la universidad: una plataforma web de orientación vocacional en C# y Azure, un simulador de examen TOEIC de escritorio y un sitio web sobre la historia de la Corona Española.",
  sobreMi: [
    "Estudio desarrollo de software y redes en la Universidad Don Bosco, en El Salvador. Me gusta construir aplicaciones completas: modelar la base de datos, programar la lógica y cuidar la interfaz.",
    "Busco prácticas o proyectos donde pueda seguir aprendiendo con código real y trabajar en equipo."
  ],
  tecnologias: ["C#", "ASP.NET Core", "Azure", "Rust", "Tauri", "SQLite", "HTML", "CSS", "JavaScript"],
  email: "samuelisaaclopeznunez@gmail.com",
  github: "https://github.com/SamuelLopez-al",
  linkedin: "",
  cv: ""
};

const PROYECTOS = [
  {
    titulo: "VocalO: Orientación Vocacional",
    curso: "Proyecto universitario",
    anio: "2026",
    descripcion: "Plataforma web de orientación vocacional basada en el modelo RIASEC. El usuario crea una cuenta, realiza un test guiado y obtiene su perfil dominante junto con carreras recomendadas según su afinidad. Incluye historial de resultados y un asistente con preguntas frecuentes. Desarrollada en C# y desplegada en Microsoft Azure.",
    imagenes: [
      { src: "assets/img/vocalo-1-inicio.webp", texto: "Página de inicio de VocalO" },
      { src: "assets/img/vocalo-2-login.webp", texto: "Inicio de sesión" },
      { src: "assets/img/vocalo-3-asistente.webp", texto: "Asistente de preguntas frecuentes" },
      { src: "assets/img/vocalo-4-resultados.webp", texto: "Historial de resultados del test RIASEC" }
    ],
    tecnologias: ["C#", "ASP.NET Core", "Azure", "HTML", "CSS", "JavaScript"],
    demo: "https://ovi-orientacion-vocacional-hfbyhacnchfuc6a4.eastus2-01.azurewebsites.net",
    codigo: "https://github.com/ceciliamartinez15/OVI-Orientacion-Vocacional"
  },
  {
    titulo: "Simulador TOEIC de escritorio",
    curso: "Horas sociales",
    anio: "2026",
    descripcion: "Aplicación de escritorio que simula el examen TOEIC de Listening y Reading. Incluye inicio de sesión, prueba de audio, temporizador por pregunta y calificación automática al enviar las respuestas. Desarrollada en equipo de dos personas.",
    imagenes: [
      { src: "assets/img/toeic-1-inicio-sesion.webp", texto: "Inicio de sesión del participante" },
      { src: "assets/img/toeic-2-bienvenida.webp", texto: "Instrucciones antes de empezar" },
      { src: "assets/img/toeic-3-prueba-audio.webp", texto: "Prueba de audio" },
      { src: "assets/img/toeic-4-indicaciones.webp", texto: "Indicaciones de la Parte 1: Photographs" },
      { src: "assets/img/toeic-5-pregunta.webp", texto: "Pregunta con imagen, opciones y temporizador" }
    ],
    tecnologias: ["Rust", "Tauri", "SQLite", "HTML", "CSS", "JavaScript"],
    demo: "",
    codigo: "https://github.com/TechLeap123/EnglishTest"
  },
  {
    titulo: "La Corona Española",
    curso: "Proyecto final",
    anio: "2026",
    descripcion: "Sitio informativo sobre la monarquía española: qué es la Corona, la familia real, hitos históricos y una cronología de la Casa de Borbón por fases. Incluye galería, el himno nacional en audio y el video de la proclamación de Felipe VI.",
    imagen: "",
    tecnologias: ["HTML", "CSS"],
    demo: "https://techleap123.github.io/CoronaEsp/",
    codigo: "https://github.com/TechLeap123/CoronaEsp"
  }
];
