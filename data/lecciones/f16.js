// Final 16: Dama contra peón en séptima. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f16",
  "numero": 16,
  "titulo": "Dama contra peón en séptima",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Dama contra peón en séptima",
      "texto": "La dama da jaques hasta obligar al rey a taparle el paso a su peón.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "6K1/8/3Q4/8/8/8/5kp1/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Jugando bien, esto se gana.",
          "hacer": []
        },
        {
          "di": "Su peón quiere coronar en g1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "g2",
                "g1"
              ]
            },
            {
              "marcar": [
                "g1"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Con jaques, obliga a su rey a ponerse delante de su peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "d6",
                "f4"
              ]
            },
            {
              "mover": [
                "f2",
                "e2"
              ]
            },
            {
              "mover": [
                "f4",
                "g3"
              ]
            },
            {
              "mover": [
                "e2",
                "f1"
              ]
            },
            {
              "mover": [
                "g3",
                "f3"
              ]
            },
            {
              "mover": [
                "f1",
                "g1"
              ]
            }
          ]
        },
        {
          "di": "Ahora el peón está tapado: tienes tiempo de acercar tu rey.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "d6",
                "f4"
              ]
            },
            {
              "mover": [
                "f2",
                "e2"
              ]
            },
            {
              "mover": [
                "f4",
                "g3"
              ]
            },
            {
              "mover": [
                "e2",
                "f1"
              ]
            },
            {
              "mover": [
                "g3",
                "f3"
              ]
            },
            {
              "mover": [
                "f1",
                "g1"
              ]
            },
            {
              "mover": [
                "g8",
                "g7"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: cuando el rey se pone delante, acerca tu rey un paso.",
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
                "f4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f16-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "6K1/8/3Q4/8/8/8/5kp1/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "g1"
          ]
        },
        "solucion": [
          "g1"
        ],
        "enunciado": "Toca la casilla donde quiere coronar el peón más avanzado.",
        "explicacion": "Esa es la casilla que hay que alcanzar o vigilar.",
        "pistas": {
          "toca-otra": "Mira bien el tablero y prueba otra casilla."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f16-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "6K1/8/3Q4/8/8/8/5kp1/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se gana. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Qf4+ Ke2",
          "di": "Tu dama va a f4 y da jaque. El rey rival va a e2.",
          "hacer": [
            {
              "flecha": [
                "d6",
                "f4"
              ]
            }
          ]
        },
        {
          "san": "Qg3 Kf1",
          "di": "Tu dama va a g3. El rey rival va a f1.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "g3"
              ]
            }
          ]
        },
        {
          "san": "Qf3+ Kg1",
          "di": "Tu dama va a f3 y da jaque. El rey rival va a g1.",
          "hacer": [
            {
              "flecha": [
                "g3",
                "f3"
              ]
            }
          ]
        },
        {
          "san": "Kg7 Kh2",
          "di": "Tu rey va a g7. El rey rival va a h2.",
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
          "san": "Qf2 Kh1",
          "di": "Tu dama va a f2. El rey rival va a h1.",
          "hacer": [
            {
              "flecha": [
                "f3",
                "f2"
              ]
            }
          ]
        },
        {
          "san": "Qh4+ Kg1",
          "di": "Tu dama va a h4 y da jaque. El rey rival va a g1.",
          "hacer": [
            {
              "flecha": [
                "f2",
                "h4"
              ]
            }
          ]
        },
        {
          "san": "Kg6 Kf1",
          "di": "Tu rey va a g6. El rey rival va a f1.",
          "hacer": [
            {
              "flecha": [
                "g7",
                "g6"
              ]
            }
          ]
        },
        {
          "san": "Qf4+ Ke2",
          "di": "Tu dama va a f4 y da jaque. El rey rival va a e2.",
          "hacer": [
            {
              "flecha": [
                "h4",
                "f4"
              ]
            }
          ]
        },
        {
          "san": "Qg3 Kf1",
          "di": "Tu dama va a g3. El rey rival va a f1.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "g3"
              ]
            }
          ]
        },
        {
          "san": "Qf3+ Kg1",
          "di": "Tu dama va a f3 y da jaque. El rey rival va a g1. Cuando el rey se pone delante, acerca tu rey un paso.",
          "hacer": [
            {
              "flecha": [
                "g3",
                "f3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f16-partida",
      "texto": "Ahora tú: gana este final.",
      "niveles": [
        "dificil"
      ],
      "fen": "6K1/8/3Q4/8/8/8/5kp1/8 w - - 0 1",
      "meta": "gana"
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
