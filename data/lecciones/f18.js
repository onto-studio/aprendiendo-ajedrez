// Final 18: Peón de alfil contra dama. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f18",
  "numero": 18,
  "titulo": "Peón de alfil contra dama",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peón de alfil contra dama",
      "texto": "El peón de alfil en séptima también tiene trucos de ahogado.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/5P2/3K4/8/8/1k6/8/q7 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Tu peón de alfil quiere coronar en f8.",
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
                "f8"
              ]
            },
            {
              "marcar": [
                "f8"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Busca el rincón g7, g8 y h8 junto a tu peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "g7",
                "g8",
                "h8"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Si la dama come f7 con tu rey en h8, es ahogado: ¡tablas!",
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
              "tipo": "sol"
            },
            {
              "marcar": [
                "g7",
                "g8",
                "h7"
              ],
              "tipo": "x"
            },
            {
              "marcar": [
                "f7"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Recuerda: rey y peón juntos: busca las casillas donde la dama no puede entrar.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "d6",
                "e7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f18-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/3K1P2/5q2/8/8/1k6/8/8 w - - 4 3",
        "objetivo": "llega",
        "pieza": "d7",
        "destino": "e8",
        "solucion": [
          "d7e8"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a e8.",
        "pistas": {
          "no-cumple-objetivo": "Rey y peón juntos: busca las casillas donde la dama no puede entrar.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f18-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/4qPK1/8/8/2k5/8/8/8 w - - 10 6",
        "objetivo": "llega",
        "pieza": "g7",
        "destino": "g8",
        "solucion": [
          "g7g8"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a g8.",
        "pistas": {
          "no-cumple-objetivo": "Rey y peón juntos: busca las casillas donde la dama no puede entrar.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f18-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/5P2/3K4/8/8/1k6/8/q7 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Ke7 Qe5+",
          "di": "Tu rey va a e7. La dama rival va a e5 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d6",
                "e7"
              ]
            }
          ]
        },
        {
          "san": "Kd7 Qf6",
          "di": "Tu rey va a d7. La dama rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "e7",
                "d7"
              ]
            }
          ]
        },
        {
          "san": "Ke8 Qe6+",
          "di": "Tu rey va a e8. Es la única que salva. La dama rival va a e6 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d7",
                "e8"
              ]
            }
          ]
        },
        {
          "san": "Kf8 Kc4",
          "di": "Tu rey va a f8. Es la única que salva. El rey rival va a c4.",
          "hacer": [
            {
              "flecha": [
                "e8",
                "f8"
              ]
            }
          ]
        },
        {
          "san": "Kg7 Qe7",
          "di": "Tu rey va a g7. La dama rival va a e7.",
          "hacer": [
            {
              "flecha": [
                "f8",
                "g7"
              ]
            }
          ]
        },
        {
          "san": "Kg8 Qg5+",
          "di": "Tu rey va a g8. Es la única que salva. La dama rival va a g5 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "g7",
                "g8"
              ]
            }
          ]
        },
        {
          "san": "Kh8 Qf6+",
          "di": "Tu rey va a h8. La dama rival va a f6 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "g8",
                "h8"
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
                "h8",
                "g8"
              ]
            }
          ]
        },
        {
          "san": "Kh8",
          "di": "Tu rey va a h8. Es la única que salva. Rey y peón juntos: busca las casillas donde la dama no puede entrar.",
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
      "id": "f18-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/5P2/3K4/8/8/1k6/8/q7 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
