// Final 32: Frenar dos peones pegados. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f32",
  "numero": 32,
  "titulo": "Frenar dos peones pegados",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Frenar dos peones pegados",
      "texto": "La torre tiene más recursos de lo que parece.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/2K4R/8/5p2/5kp1/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Sus peones quieren f1 y g1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f4",
                "f1"
              ]
            },
            {
              "flecha": [
                "g3",
                "g1"
              ]
            }
          ]
        },
        {
          "di": "La torre ataca el peón de atrás desde f6.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h6",
                "f6"
              ]
            },
            {
              "flecha": [
                "f6",
                "f4"
              ]
            }
          ]
        },
        {
          "di": "Si g avanza, ponte detrás de él: no lo sueltes.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h6",
                "f6"
              ]
            },
            {
              "mover": [
                "g3",
                "g2"
              ]
            },
            {
              "mover": [
                "f6",
                "g6"
              ]
            },
            {
              "flecha": [
                "g6",
                "g2"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: ataca los peones de lado y por detrás.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h6",
                "f6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f32-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/2K4R/8/5p2/5kp1/8/8 w - - 0 1",
        "objetivo": "llega",
        "pieza": "h6",
        "destino": "f6",
        "solucion": [
          "h6f6"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a f6.",
        "pistas": {
          "no-cumple-objetivo": "Ataca los peones de lado y por detrás.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f32-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/2K2R2/8/5p2/5k2/6p1/8 w - - 0 2",
        "objetivo": "llega",
        "pieza": "f6",
        "destino": "g6",
        "solucion": [
          "f6g6"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a g6.",
        "pistas": {
          "no-cumple-objetivo": "Ataca los peones de lado y por detrás.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f32-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/2K3R1/8/5p2/8/5kp1/8 w - - 2 3",
        "objetivo": "llega",
        "pieza": "c6",
        "destino": "d5",
        "solucion": [
          "c6d5"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a d5.",
        "pistas": {
          "no-cumple-objetivo": "Ataca los peones de lado y por detrás.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f32-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/2K4R/8/5p2/5kp1/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rf6 g2",
          "di": "Tu torre va a f6. Es la única que salva. El peón rival va a g2.",
          "hacer": [
            {
              "flecha": [
                "h6",
                "f6"
              ]
            }
          ]
        },
        {
          "san": "Rg6 Kf2",
          "di": "Tu torre va a g6. Es la única que salva. El rey rival va a f2.",
          "hacer": [
            {
              "flecha": [
                "f6",
                "g6"
              ]
            }
          ]
        },
        {
          "san": "Kd5 f3",
          "di": "Tu rey va a d5. Es la única que salva. El peón rival va a f3.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Ke4 g1=Q",
          "di": "Tu rey va a e4. Es la única que salva. El peón rival corona en g1. Ataca los peones de lado y por detrás.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "e4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f32-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/2K4R/8/5p2/5kp1/8/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
