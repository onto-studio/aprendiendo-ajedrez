// Final 7: Torre contra alfil: rincón bueno. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f07",
  "numero": 7,
  "titulo": "Torre contra alfil: rincón bueno",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Torre contra alfil: rincón bueno",
      "texto": "En el rincón del color contrario a su alfil, el rival aguanta.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "7k/R7/7K/8/8/1b6/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "La esquina h8 es oscura y su alfil va por las claras: es el rincón bueno para él.",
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
              "flecha": [
                "b3",
                "g8"
              ]
            }
          ]
        },
        {
          "di": "Si das jaque por la fila 8, su alfil se mete en g8.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "a7",
                "a8"
              ]
            },
            {
              "mover": [
                "b3",
                "g8"
              ]
            }
          ]
        },
        {
          "di": "En el rincón bueno siempre hay con qué taparse: son tablas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "a7",
                "a8"
              ]
            },
            {
              "mover": [
                "b3",
                "g8"
              ]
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
          "di": "Recuerda: aprende la defensa: el alfil se interpone cuando hay jaque.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a7",
                "a8"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f07-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "7k/R7/7K/8/8/1b6/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "h8"
          ]
        },
        "solucion": [
          "h8"
        ],
        "enunciado": "Toca el rey rival: es al que tienes que vigilar.",
        "explicacion": "Muy bien: ese es el rey rival.",
        "pistas": {
          "toca-otra": "Mira bien el tablero y prueba otra casilla."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f07-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "7k/R7/7K/8/8/1b6/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Ra8+ Bg8",
          "di": "Tu torre va a a8 y da jaque. El alfil rival va a g8.",
          "hacer": [
            {
              "flecha": [
                "a7",
                "a8"
              ]
            }
          ]
        },
        {
          "san": "Ra7 Bb3",
          "di": "Tu torre va a a7. El alfil rival va a b3.",
          "hacer": [
            {
              "flecha": [
                "a8",
                "a7"
              ]
            }
          ]
        },
        {
          "san": "Kg6 Bc4",
          "di": "Tu rey va a g6. El alfil rival va a c4.",
          "hacer": [
            {
              "flecha": [
                "h6",
                "g6"
              ]
            }
          ]
        },
        {
          "san": "Rh7+ Kg8",
          "di": "Tu torre va a h7 y da jaque. El rey rival va a g8.",
          "hacer": [
            {
              "flecha": [
                "a7",
                "h7"
              ]
            }
          ]
        },
        {
          "san": "Rc7 Bd3+",
          "di": "Tu torre va a c7. El alfil rival va a d3 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "h7",
                "c7"
              ]
            }
          ]
        },
        {
          "san": "Kh6 Be4",
          "di": "Tu rey va a h6. El alfil rival va a e4. Aprende la defensa: el alfil se interpone cuando hay jaque.",
          "hacer": [
            {
              "flecha": [
                "g6",
                "h6"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f07-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "7k/R7/7K/8/8/1b6/8/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
