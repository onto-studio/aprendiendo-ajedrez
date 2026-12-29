// Final 17: Peón de torre contra dama. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f17",
  "numero": 17,
  "titulo": "Peón de torre contra dama",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peón de torre contra dama",
      "texto": "Con un peón de la orilla a punto de coronar, el ahogado puede salvarte.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/5K1P/8/8/3q4/8/8/2k5 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Tu peón de torre quiere coronar en h8.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h7",
                "h8"
              ]
            },
            {
              "marcar": [
                "h8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Tu rey se queda pegado al peón, en estas casillas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "g6",
                "g7",
                "g8",
                "h8"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "En la esquina aparecen ahogados: por eso la dama no puede acercar tranquila a su rey.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "h8"
              ],
              "tipo": "objetivo"
            },
            {
              "marcar": [
                "g8"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Recuerda: quédate pegado a tu peón y busca el rincón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "f7",
                "g8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f17-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/5K1P/8/8/3q4/8/8/2k5 w - - 0 1",
        "objetivo": "llega",
        "pieza": "f7",
        "destino": "g8",
        "solucion": [
          "f7g8"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a g8.",
        "pistas": {
          "no-cumple-objetivo": "Quédate pegado a tu peón y busca el rincón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f17-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/5K1P/7q/8/8/8/8/2k5 w - - 6 4",
        "objetivo": "llega",
        "pieza": "f7",
        "destino": "g8",
        "solucion": [
          "f7g8"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a g8.",
        "pistas": {
          "no-cumple-objetivo": "Quédate pegado a tu peón y busca el rincón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f17-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/5K1P/8/8/3q4/8/8/2k5 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kg8 Qd8+",
          "di": "Tu rey va a g8. Es la única que salva. La dama rival va a d8 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "f7",
                "g8"
              ]
            }
          ]
        },
        {
          "san": "Kg7 Qg5+",
          "di": "Tu rey va a g7. Es la única que salva. La dama rival va a g5 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "g8",
                "g7"
              ]
            }
          ]
        },
        {
          "san": "Kf7 Qh6",
          "di": "Tu rey va a f7. La dama rival va a h6.",
          "hacer": [
            {
              "flecha": [
                "g7",
                "f7"
              ]
            }
          ]
        },
        {
          "san": "Kg8 Qg6+",
          "di": "Tu rey va a g8. Es la única que salva. La dama rival va a g6 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "f7",
                "g8"
              ]
            }
          ]
        },
        {
          "san": "Kh8 Kd2",
          "di": "Tu rey va a h8. Es la única que salva. El rey rival va a d2. Quédate pegado a tu peón y busca el rincón.",
          "hacer": [
            {
              "flecha": [
                "g8",
                "h8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f17-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/5K1P/8/8/3q4/8/8/2k5 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
