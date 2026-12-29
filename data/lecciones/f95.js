// Final 95: La defensa de Cochrane. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f95",
  "numero": 95,
  "titulo": "La defensa de Cochrane",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "La defensa de Cochrane",
      "texto": "Lejos de la orilla, la torre clava el alfil y hay tablas.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/7r/8/4bk2/R7/5K2/8/8 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su rey y su alfil están en la misma fila: una torre ahí lo clava.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": "linea:a5-f5",
              "tipo": "luz"
            },
            {
              "marcar": [
                "e5"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Saca tu rey de la orilla y de las líneas de jaque.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "e2",
                "d2",
                "d3"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Con el alfil clavado no pueden atacar: son tablas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a4",
                "a5"
              ]
            },
            {
              "marcar": [
                "e5"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Recuerda: clava el alfil y saca tu rey de la orilla.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "a4",
                "b4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f95-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/7r/8/4bk2/R7/5K2/8/8 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "f5"
          ]
        },
        "solucion": [
          "f5"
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
      "id": "f95-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/7r/8/4bk2/R7/5K2/8/8 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Rb4 Rh3+",
          "di": "Tu torre va a b4. La torre rival va a h3 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "a4",
                "b4"
              ]
            }
          ]
        },
        {
          "san": "Ke2 Ra3",
          "di": "Tu rey va a e2. La torre rival va a a3.",
          "hacer": [
            {
              "flecha": [
                "f3",
                "e2"
              ]
            }
          ]
        },
        {
          "san": "Rc4 Bd6",
          "di": "Tu torre va a c4. El alfil rival va a d6.",
          "hacer": [
            {
              "flecha": [
                "b4",
                "c4"
              ]
            }
          ]
        },
        {
          "san": "Rc2 Ke4",
          "di": "Tu torre va a c2. El rey rival va a e4.",
          "hacer": [
            {
              "flecha": [
                "c4",
                "c2"
              ]
            }
          ]
        },
        {
          "san": "Rc4+ Kd5",
          "di": "Tu torre va a c4 y da jaque. El rey rival va a d5.",
          "hacer": [
            {
              "flecha": [
                "c2",
                "c4"
              ]
            }
          ]
        },
        {
          "san": "Rg4 Be5",
          "di": "Tu torre va a g4. El alfil rival va a e5.",
          "hacer": [
            {
              "flecha": [
                "c4",
                "g4"
              ]
            }
          ]
        },
        {
          "san": "Rh4 Rg3",
          "di": "Tu torre va a h4. La torre rival va a g3.",
          "hacer": [
            {
              "flecha": [
                "g4",
                "h4"
              ]
            }
          ]
        },
        {
          "san": "Ra4",
          "di": "Tu torre va a a4. Clava el alfil y saca tu rey de la orilla.",
          "hacer": [
            {
              "flecha": [
                "h4",
                "a4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f95-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/7r/8/4bk2/R7/5K2/8/8 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
