// Final 20: Dama contra dama tras coronar. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f20",
  "numero": 20,
  "titulo": "Dama contra dama tras coronar",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Dama contra dama tras coronar",
      "texto": "Tras una carrera de peones, a veces quien mueve primero gana la otra dama.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/8/8/8/k2K4/2Q5/q7 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Las dos damas están en el tablero, pero te toca a ti.",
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
              "tipo": "objetivo"
            },
            {
              "marcar": [
                "c2"
              ],
              "tipo": "sol"
            }
          ]
        },
        {
          "di": "Da jaques: c5, c4 y a6, acercándote a su rey.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "c2",
                "c5"
              ]
            },
            {
              "mover": [
                "a3",
                "a2"
              ]
            },
            {
              "mover": [
                "c5",
                "c4"
              ]
            },
            {
              "mover": [
                "a2",
                "a3"
              ]
            },
            {
              "mover": [
                "c4",
                "a6"
              ]
            },
            {
              "flecha": [
                "a6",
                "a3"
              ]
            }
          ]
        },
        {
          "di": "Mientras le das jaque, su dama no puede hacer nada.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "c2",
                "c5"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: da jaques que acerquen tu dama hasta ganar o dar mate.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "c2",
                "c5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f20-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/8/8/k2K4/2Q5/q7 w - - 0 1",
        "objetivo": "llega",
        "pieza": "c2",
        "destino": "c5",
        "solucion": [
          "c2c5"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu dama va a c5 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Da jaques que acerquen tu dama hasta ganar o dar mate.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f20-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/2Q5/8/3K4/k7/q7 w - - 2 2",
        "objetivo": "llega",
        "pieza": "c5",
        "destino": "c4",
        "solucion": [
          "c5c4"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu dama va a c4 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Da jaques que acerquen tu dama hasta ganar o dar mate.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f20-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/8/8/8/k2K4/2Q5/q7 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Qc5+ Ka2",
          "di": "Tu dama va a c5 y da jaque. Es la única que gana. El rey rival va a a2.",
          "hacer": [
            {
              "flecha": [
                "c2",
                "c5"
              ]
            }
          ]
        },
        {
          "san": "Qc4+ Ka3",
          "di": "Tu dama va a c4 y da jaque. Es la única que gana. El rey rival va a a3.",
          "hacer": [
            {
              "flecha": [
                "c5",
                "c4"
              ]
            }
          ]
        },
        {
          "san": "Qa6+ Kb2",
          "di": "Tu dama va a a6 y da jaque. El rey rival va a b2.",
          "hacer": [
            {
              "flecha": [
                "c4",
                "a6"
              ]
            }
          ]
        },
        {
          "san": "Qb5+ Ka3",
          "di": "Tu dama va a b5 y da jaque. El rey rival va a a3.",
          "hacer": [
            {
              "flecha": [
                "a6",
                "b5"
              ]
            }
          ]
        },
        {
          "san": "Qa5+ Kb2",
          "di": "Tu dama va a a5 y da jaque. El rey rival va a b2.",
          "hacer": [
            {
              "flecha": [
                "b5",
                "a5"
              ]
            }
          ]
        },
        {
          "san": "Qb4+ Ka2",
          "di": "Tu dama va a b4 y da jaque. El rey rival va a a2.",
          "hacer": [
            {
              "flecha": [
                "a5",
                "b4"
              ]
            }
          ]
        },
        {
          "san": "Kc2",
          "di": "Tu rey va a c2. Da jaques que acerquen tu dama hasta ganar o dar mate.",
          "hacer": [
            {
              "flecha": [
                "d3",
                "c2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f20-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/8/8/8/k2K4/2Q5/q7 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
