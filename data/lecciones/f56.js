// Final 56: La defensa de Kling y Horwitz. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f56",
  "numero": 56,
  "titulo": "La defensa de Kling y Horwitz",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "La defensa de Kling y Horwitz",
      "texto": "Con peón central o de alfil, la torre detrás y el rey al lado aguantan.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/8/8/3kpR2/8/7r/4K3 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "La torre se va atrás del peón, lejos.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f4",
                "f8"
              ]
            },
            {
              "marcar": "linea:e4-e8",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Tu rey se queda en la primera fila, junto al camino del peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "d1",
                "e1",
                "f1"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Cuando su rey avance, la torre da jaque o ataca el peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f4",
                "f8"
              ]
            },
            {
              "mover": [
                "d4",
                "d3"
              ]
            },
            {
              "mover": [
                "f8",
                "e8"
              ]
            },
            {
              "flecha": [
                "e8",
                "e4"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: ataca el peón desde atrás y aparta el rey al lado corto.",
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
                "f8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f56-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "5R2/8/8/8/4p3/3k4/7r/4K3 w - - 2 2",
        "objetivo": "llega",
        "pieza": "f8",
        "destino": "e8",
        "solucion": [
          "f8e8"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a e8.",
        "pistas": {
          "no-cumple-objetivo": "Ataca el peón desde atrás y aparta el rey al lado corto.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f56-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "4R3/8/8/8/4p3/5k2/2K5/7r w - - 8 5",
        "objetivo": "llega",
        "pieza": "c2",
        "destino": "d2",
        "solucion": [
          "c2d2"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a d2.",
        "pistas": {
          "no-cumple-objetivo": "Ataca el peón desde atrás y aparta el rey al lado corto.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f56-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "4R3/8/8/8/4p3/4k3/2K5/4r3 w - - 16 9",
        "objetivo": "llega",
        "pieza": "e8",
        "destino": "h8",
        "solucion": [
          "e8h8"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a h8.",
        "pistas": {
          "no-cumple-objetivo": "Ataca el peón desde atrás y aparta el rey al lado corto.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f56-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/8/8/3kpR2/8/7r/4K3 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rf8 Kd3",
          "di": "Tu torre va a f8. El rey rival va a d3.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "f8"
              ]
            }
          ]
        },
        {
          "san": "Re8 Ke3",
          "di": "Tu torre va a e8. Es la única que salva. El rey rival va a e3.",
          "hacer": [
            {
              "flecha": [
                "f8",
                "e8"
              ]
            }
          ]
        },
        {
          "san": "Kd1 Rh1+",
          "di": "Tu rey va a d1. La torre rival va a h1 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "e1",
                "d1"
              ]
            }
          ]
        },
        {
          "san": "Kc2 Kf3",
          "di": "Tu rey va a c2. El rey rival va a f3.",
          "hacer": [
            {
              "flecha": [
                "d1",
                "c2"
              ]
            }
          ]
        },
        {
          "san": "Kd2 Rh2+",
          "di": "Tu rey va a d2. Es la única que salva. La torre rival va a h2 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "c2",
                "d2"
              ]
            }
          ]
        },
        {
          "san": "Ke1 Ke3",
          "di": "Tu rey va a e1. El rey rival va a e3.",
          "hacer": [
            {
              "flecha": [
                "d2",
                "e1"
              ]
            }
          ]
        },
        {
          "san": "Kd1 Rh1+",
          "di": "Tu rey va a d1. La torre rival va a h1 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "e1",
                "d1"
              ]
            }
          ]
        },
        {
          "san": "Kc2 Re1",
          "di": "Tu rey va a c2. La torre rival va a e1.",
          "hacer": [
            {
              "flecha": [
                "d1",
                "c2"
              ]
            }
          ]
        },
        {
          "san": "Rh8 Rf1",
          "di": "Tu torre va a h8. Es la única que salva. La torre rival va a f1.",
          "hacer": [
            {
              "flecha": [
                "e8",
                "h8"
              ]
            }
          ]
        },
        {
          "san": "Re8",
          "di": "Tu torre va a e8. Es la única que salva. Ataca el peón desde atrás y aparta el rey al lado corto.",
          "hacer": [
            {
              "flecha": [
                "h8",
                "e8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f56-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/8/8/3kpR2/8/7r/4K3 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
