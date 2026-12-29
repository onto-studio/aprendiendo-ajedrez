// Final 12: Peón de torre en tercera. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f12",
  "numero": 12,
  "titulo": "Peón de torre en tercera",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peón de torre en tercera",
      "texto": "Al peón de la orilla todavía se le puede dar la vuelta con el caballo.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/K7/4N3/8/7p/7k/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su peón quiere llegar a h1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h3",
                "h1"
              ]
            },
            {
              "marcar": [
                "h1"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "El caballo rodea al rey: jaque en g4 y luego a e3.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e5",
                "g4"
              ]
            },
            {
              "mover": [
                "h2",
                "g3"
              ]
            },
            {
              "mover": [
                "g4",
                "e3"
              ]
            }
          ]
        },
        {
          "di": "Desde f1 y h2 el caballo frena el peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "f1",
                "h2"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Recuerda: da la vuelta con saltos precisos hasta frenar el peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e5",
                "g4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f12-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/K7/8/6N1/6kp/8/8 w - - 2 2",
        "objetivo": "llega",
        "pieza": "g4",
        "destino": "e3",
        "solucion": [
          "g4e3"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu caballo va a e3.",
        "pistas": {
          "no-cumple-objetivo": "Da la vuelta con saltos precisos hasta frenar el peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f12-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/K7/8/8/4Nk1p/8/8 w - - 4 3",
        "objetivo": "llega",
        "pieza": "e3",
        "destino": "f1",
        "solucion": [
          "e3f1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu caballo va a f1.",
        "pistas": {
          "no-cumple-objetivo": "Da la vuelta con saltos precisos hasta frenar el peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f12-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/K7/8/8/7p/5k2/5N2 w - - 6 4",
        "objetivo": "llega",
        "pieza": "f1",
        "destino": "h2",
        "solucion": [
          "f1h2"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu caballo va a h2.",
        "pistas": {
          "no-cumple-objetivo": "Da la vuelta con saltos precisos hasta frenar el peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f12-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/K7/4N3/8/7p/7k/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Ng4+ Kg3",
          "di": "Tu caballo va a g4 y da jaque. El rey rival va a g3.",
          "hacer": [
            {
              "flecha": [
                "e5",
                "g4"
              ]
            }
          ]
        },
        {
          "san": "Ne3 Kf3",
          "di": "Tu caballo va a e3. Es la única que salva. El rey rival va a f3.",
          "hacer": [
            {
              "flecha": [
                "g4",
                "e3"
              ]
            }
          ]
        },
        {
          "san": "Nf1 Kf2",
          "di": "Tu caballo va a f1. Es la única que salva. El rey rival va a f2.",
          "hacer": [
            {
              "flecha": [
                "e3",
                "f1"
              ]
            }
          ]
        },
        {
          "san": "Nh2 Ke1",
          "di": "Tu caballo va a h2. Es la única que salva. El rey rival va a e1. Da la vuelta con saltos precisos hasta frenar el peón.",
          "hacer": [
            {
              "flecha": [
                "f1",
                "h2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f12-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/K7/4N3/8/7p/7k/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
