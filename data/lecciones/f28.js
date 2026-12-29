// Final 28: Ahogado en el rincón. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f28",
  "numero": 28,
  "titulo": "Ahogado en el rincón",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Ahogado en el rincón",
      "texto": "Con el peón en la orilla, el ahogado puede salvar al que lo empuja.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "7R/8/8/8/8/8/pk1K4/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su peón está a un paso de a1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a2",
                "a1"
              ]
            },
            {
              "marcar": [
                "a1"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Con jaque en b8, su rey se mete en la esquina.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "h8",
                "b8"
              ]
            },
            {
              "mover": [
                "b2",
                "a1"
              ]
            }
          ]
        },
        {
          "di": "Ojo: si le quitas todas las casillas, es ahogado y son tablas.",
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
              "marcar": [
                "b1",
                "b2"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: aquí la torre no logra más que tablas: aprende a reconocerlo.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "h8",
                "b8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f28-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "7R/8/8/8/8/8/pk1K4/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "a1"
          ]
        },
        "solucion": [
          "a1"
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
      "id": "f28-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "7R/8/8/8/8/8/pk1K4/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rb8+ Ka1",
          "di": "Tu torre va a b8 y da jaque. El rey rival va a a1.",
          "hacer": [
            {
              "flecha": [
                "h8",
                "b8"
              ]
            }
          ]
        },
        {
          "san": "Ra8 Kb2",
          "di": "Tu torre va a a8. El rey rival va a b2.",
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
          "san": "Rb8+ Ka1",
          "di": "Tu torre va a b8 y da jaque. El rey rival va a a1.",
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
          "san": "Rc8 Kb2",
          "di": "Tu torre va a c8. El rey rival va a b2. Aquí la torre no logra más que tablas: aprende a reconocerlo.",
          "hacer": [
            {
              "flecha": [
                "b8",
                "c8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f28-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "7R/8/8/8/8/8/pk1K4/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
