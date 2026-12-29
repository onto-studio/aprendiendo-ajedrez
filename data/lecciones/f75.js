// Final 75: Torre pasiva ante el peón en séptima. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f75",
  "numero": 75,
  "titulo": "Torre pasiva ante el peón en séptima",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Torre pasiva ante el peón en séptima",
      "texto": "Con tu torre delante de tu peón, queda atada y es difícil ganar.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "R7/P5k1/8/8/8/6P1/6K1/r7 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Tu torre está atada: si sale de a8, pierdes el peón a7.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "a8"
              ],
              "tipo": "x"
            },
            {
              "flecha": [
                "a1",
                "a7"
              ]
            }
          ]
        },
        {
          "di": "Su rey se queda en g7 o h7, donde no estorba su torre.",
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
                "h7"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Cuando tu rey llega a b6, lo persigue a jaques desde atrás.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "g2",
                "f3"
              ]
            },
            {
              "mover": [
                "a1",
                "a2"
              ]
            },
            {
              "mover": [
                "f3",
                "e4"
              ]
            },
            {
              "mover": [
                "a2",
                "a1"
              ]
            },
            {
              "mover": [
                "e4",
                "d5"
              ]
            },
            {
              "mover": [
                "a1",
                "a2"
              ]
            },
            {
              "mover": [
                "d5",
                "c6"
              ]
            },
            {
              "mover": [
                "a2",
                "a1"
              ]
            },
            {
              "mover": [
                "c6",
                "b6"
              ]
            },
            {
              "mover": [
                "a1",
                "b1"
              ]
            },
            {
              "marcar": "linea:b1-b5",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Recuerda: el rival te persigue a jaques: son tablas.",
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
                "f3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f75-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "R7/P5k1/8/8/8/6P1/6K1/r7 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "a8"
          ]
        },
        "solucion": [
          "a8"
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
      "id": "f75-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "R7/P5k1/8/8/8/6P1/6K1/r7 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Kf3 Ra2",
          "di": "Tu rey va a f3. La torre rival va a a2.",
          "hacer": [
            {
              "flecha": [
                "g2",
                "f3"
              ]
            }
          ]
        },
        {
          "san": "Ke4 Ra1",
          "di": "Tu rey va a e4. La torre rival va a a1.",
          "hacer": [
            {
              "flecha": [
                "f3",
                "e4"
              ]
            }
          ]
        },
        {
          "san": "Kd5 Ra2",
          "di": "Tu rey va a d5. La torre rival va a a2.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "d5"
              ]
            }
          ]
        },
        {
          "san": "Kc6 Ra1",
          "di": "Tu rey va a c6. La torre rival va a a1.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "Kb6 Rb1+",
          "di": "Tu rey va a b6. La torre rival va a b1 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "b6"
              ]
            }
          ]
        },
        {
          "san": "Kc6 Ra1",
          "di": "Tu rey va a c6. La torre rival va a a1.",
          "hacer": [
            {
              "flecha": [
                "b6",
                "c6"
              ]
            }
          ]
        },
        {
          "san": "g4 Ra2",
          "di": "Tu peón va a g4. La torre rival va a a2.",
          "hacer": [
            {
              "flecha": [
                "g3",
                "g4"
              ]
            }
          ]
        },
        {
          "san": "g5 Ra1",
          "di": "Tu peón va a g5. La torre rival va a a1.",
          "hacer": [
            {
              "flecha": [
                "g4",
                "g5"
              ]
            }
          ]
        },
        {
          "san": "g6 Ra2",
          "di": "Tu peón va a g6. La torre rival va a a2.",
          "hacer": [
            {
              "flecha": [
                "g5",
                "g6"
              ]
            }
          ]
        },
        {
          "san": "Kb7 Rb2+",
          "di": "Tu rey va a b7. La torre rival va a b2 y da jaque. El rival te persigue a jaques: son tablas.",
          "hacer": [
            {
              "flecha": [
                "c6",
                "b7"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f75-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "R7/P5k1/8/8/8/6P1/6K1/r7 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
