// Final 65: Torre delante del peón de torre. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f65",
  "numero": 65,
  "titulo": "Torre delante del peón de torre",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Torre delante del peón de torre",
      "texto": "La torre rival está atada delante de su peón: tu rey espera cerca de la esquina.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "R7/6k1/8/8/8/8/p4K2/r7 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su torre está delante de su peón: si se va, el peón queda solo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "a1"
              ],
              "tipo": "x"
            },
            {
              "flecha": [
                "a8",
                "a2"
              ]
            }
          ]
        },
        {
          "di": "Tu rey espera en g2 o h2.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "g2",
                "h2"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Si su rey va a cuidar el peón, dale jaques desde atrás.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "f2",
                "g2"
              ]
            },
            {
              "mover": [
                "g7",
                "f6"
              ]
            },
            {
              "flecha": [
                "a8",
                "f8"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: cuando su rey se aleje del peón, dale jaques.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f2",
                "g2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f65-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "R7/8/8/8/8/1k6/p5K1/r7 w - - 10 6",
        "objetivo": "llega",
        "pieza": "a8",
        "destino": "b8",
        "solucion": [
          "a8b8"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a b8 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Cuando su rey se aleje del peón, dale jaques.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f65-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "1R6/8/8/8/8/k7/p5K1/r7 w - - 12 7",
        "objetivo": "llega",
        "pieza": "b8",
        "destino": "a8",
        "solucion": [
          "b8a8"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a a8 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Cuando su rey se aleje del peón, dale jaques.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f65-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "R7/6k1/8/8/8/8/p4K2/r7 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kg2 Kf6",
          "di": "Tu rey va a g2. El rey rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "f2",
                "g2"
              ]
            }
          ]
        },
        {
          "san": "Kh2 Ke5",
          "di": "Tu rey va a h2. El rey rival va a e5.",
          "hacer": [
            {
              "flecha": [
                "g2",
                "h2"
              ]
            }
          ]
        },
        {
          "san": "Kg2 Kd4",
          "di": "Tu rey va a g2. El rey rival va a d4.",
          "hacer": [
            {
              "flecha": [
                "h2",
                "g2"
              ]
            }
          ]
        },
        {
          "san": "Kh2 Kc3",
          "di": "Tu rey va a h2. El rey rival va a c3.",
          "hacer": [
            {
              "flecha": [
                "g2",
                "h2"
              ]
            }
          ]
        },
        {
          "san": "Kg2 Kb3",
          "di": "Tu rey va a g2. El rey rival va a b3.",
          "hacer": [
            {
              "flecha": [
                "h2",
                "g2"
              ]
            }
          ]
        },
        {
          "san": "Rb8+ Ka3",
          "di": "Tu torre va a b8 y da jaque. Es la única que salva. El rey rival va a a3.",
          "hacer": [
            {
              "flecha": [
                "a8",
                "b8"
              ]
            }
          ]
        },
        {
          "san": "Ra8+ Kb4",
          "di": "Tu torre va a a8 y da jaque. Es la única que salva. El rey rival va a b4.",
          "hacer": [
            {
              "flecha": [
                "b8",
                "a8"
              ]
            }
          ]
        },
        {
          "san": "Kh2",
          "di": "Tu rey va a h2. Cuando su rey se aleje del peón, dale jaques.",
          "hacer": [
            {
              "flecha": [
                "g2",
                "h2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f65-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "R7/6k1/8/8/8/8/p4K2/r7 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
