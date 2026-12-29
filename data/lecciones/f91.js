// Final 91: La mayoría lisiada. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas con Stockfish. Textos originales (CC BY 4.0).
export default {
  "id": "f91",
  "numero": 91,
  "titulo": "La mayoría lisiada",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "La mayoría lisiada",
      "texto": "Los peones doblados cuestan más para crear un pasado, pero se puede.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/1p6/4k1p1/1p6/1P2KPP1/8/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Con f y g puedes crear un peón libre.",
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
                "f5"
              ]
            },
            {
              "flecha": [
                "g4",
                "g5"
              ]
            }
          ]
        },
        {
          "di": "Jaque con f5 y se cambian peones.",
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
                "f5"
              ]
            },
            {
              "mover": [
                "g6",
                "f5"
              ]
            },
            {
              "mover": [
                "g4",
                "f5"
              ]
            }
          ]
        },
        {
          "di": "Luego tu rey avanza: f4, e5.",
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
                "f5"
              ]
            },
            {
              "mover": [
                "g6",
                "f5"
              ]
            },
            {
              "mover": [
                "g4",
                "f5"
              ]
            },
            {
              "mover": [
                "e6",
                "f6"
              ]
            },
            {
              "mover": [
                "e4",
                "f4"
              ]
            },
            {
              "marcar": [
                "e5",
                "e6"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: entrega peones para abrir camino a tu rey.",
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
                "f5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f91-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/1p6/4k3/1p3p2/1P2K1P1/8/8/8 w - - 0 2",
        "objetivo": "llega",
        "pieza": "g4",
        "destino": "f5",
        "solucion": [
          "g4f5"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu peón come en f5 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Entrega peones para abrir camino a tu rey.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f91-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/1p6/5k2/1p3P2/1P2K3/8/8/8 w - - 1 3",
        "objetivo": "llega",
        "pieza": "e4",
        "destino": "f4",
        "solucion": [
          "e4f4"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a f4.",
        "pistas": {
          "no-cumple-objetivo": "Entrega peones para abrir camino a tu rey.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f91-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/1p3k2/5P2/1p2K3/1P6/8/8/8 w - - 1 6",
        "objetivo": "llega",
        "pieza": "e5",
        "destino": "f5",
        "solucion": [
          "e5f5"
        ],
        "enunciado": "Solo una jugada gana. ¡Encuéntrala!",
        "explicacion": "Tu rey va a f5.",
        "pistas": {
          "no-cumple-objetivo": "Entrega peones para abrir camino a tu rey.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f91-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/1p6/4k1p1/1p6/1P2KPP1/8/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "f5+ gxf5+",
          "di": "Tu peón va a f5 y da jaque. El peón rival come en f5 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "f5"
              ]
            }
          ]
        },
        {
          "san": "gxf5+ Kf6",
          "di": "Tu peón come en f5 y da jaque. Es la única que gana. El rey rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "g4",
                "f5"
              ]
            }
          ]
        },
        {
          "san": "Kf4 Kf7",
          "di": "Tu rey va a f4. Es la única que gana. El rey rival va a f7.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "f4"
              ]
            }
          ]
        },
        {
          "san": "Ke5 Ke7",
          "di": "Tu rey va a e5. El rey rival va a e7.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "e5"
              ]
            }
          ]
        },
        {
          "san": "f6+ Kf7",
          "di": "Tu peón va a f6 y da jaque. El rey rival va a f7.",
          "hacer": [
            {
              "flecha": [
                "f5",
                "f6"
              ]
            }
          ]
        },
        {
          "san": "Kf5 Ke8",
          "di": "Tu rey va a f5. Es la única que gana. El rey rival va a e8.",
          "hacer": [
            {
              "flecha": [
                "e5",
                "f5"
              ]
            }
          ]
        },
        {
          "san": "Ke6 Kf8",
          "di": "Tu rey va a e6. El rey rival va a f8. Entrega peones para abrir camino a tu rey.",
          "hacer": [
            {
              "flecha": [
                "f5",
                "e6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f91-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/1p6/4k1p1/1p6/1P2KPP1/8/8/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
