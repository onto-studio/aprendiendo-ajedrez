// Final 50: Dentro del cuadrado del peón. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f50",
  "numero": 50,
  "titulo": "Dentro del cuadrado del peón",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Dentro del cuadrado del peón",
      "texto": "El rey defensor y su alfil se reparten el trabajo.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/5k2/8/4Kp2/8/1p1b4/8/2B5 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Sus peones quieren b1 y f1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "b3",
                "b1"
              ]
            },
            {
              "flecha": [
                "f5",
                "f1"
              ]
            }
          ]
        },
        {
          "di": "Este es el cuadrado del peón f: tu rey está dentro.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "b1",
                "b2",
                "b3",
                "b4",
                "b5",
                "c1",
                "c2",
                "c3",
                "c4",
                "c5",
                "d1",
                "d2",
                "d3",
                "d4",
                "d5",
                "e1",
                "e2",
                "e3",
                "e4",
                "e5",
                "f1",
                "f2",
                "f3",
                "f4",
                "f5"
              ],
              "tipo": "zona"
            },
            {
              "marcar": [
                "e5"
              ],
              "tipo": "sol"
            }
          ]
        },
        {
          "di": "Del peón b se encarga tu alfil desde b2.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "c1",
                "b2"
              ]
            },
            {
              "flecha": [
                "b2",
                "b3"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: que tu rey nunca salga del cuadrado del peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "c1",
                "b2"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f50-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/6k1/4Kp2/8/1p1b4/1B6/8 w - - 2 2",
        "objetivo": "llega",
        "pieza": "e5",
        "destino": "f4",
        "solucion": [
          "e5f4"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a f4.",
        "pistas": {
          "no-cumple-objetivo": "Que tu rey nunca salga del cuadrado del peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f50-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/5pk1/8/1p1b2K1/1B6/8 w - - 6 4",
        "objetivo": "llega",
        "pieza": "b2",
        "destino": "c1",
        "solucion": [
          "b2c1"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu alfil va a c1 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Que tu rey nunca salga del cuadrado del peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f50-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/5p2/2k1bK2/1p6/1B6/8 w - - 16 9",
        "objetivo": "llega",
        "pieza": "f4",
        "destino": "e3",
        "solucion": [
          "f4e3"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu rey va a e3.",
        "pistas": {
          "no-cumple-objetivo": "Que tu rey nunca salga del cuadrado del peón.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f50-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/5k2/8/4Kp2/8/1p1b4/8/2B5 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Bb2 Kg6",
          "di": "Tu alfil va a b2. El rey rival va a g6.",
          "hacer": [
            {
              "flecha": [
                "c1",
                "b2"
              ]
            }
          ]
        },
        {
          "san": "Kf4 Kh5",
          "di": "Tu rey va a f4. Es la única que salva. El rey rival va a h5.",
          "hacer": [
            {
              "flecha": [
                "e5",
                "f4"
              ]
            }
          ]
        },
        {
          "san": "Kg3 Kg5",
          "di": "Tu rey va a g3. El rey rival va a g5.",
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
          "san": "Bc1+ Kf6",
          "di": "Tu alfil va a c1 y da jaque. Es la única que salva. El rey rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "b2",
                "c1"
              ]
            }
          ]
        },
        {
          "san": "Bb2+ Ke6",
          "di": "Tu alfil va a b2 y da jaque. El rey rival va a e6.",
          "hacer": [
            {
              "flecha": [
                "c1",
                "b2"
              ]
            }
          ]
        },
        {
          "san": "Kf4 Kd5",
          "di": "Tu rey va a f4. El rey rival va a d5.",
          "hacer": [
            {
              "flecha": [
                "g3",
                "f4"
              ]
            }
          ]
        },
        {
          "san": "Ke3 Be4",
          "di": "Tu rey va a e3. El alfil rival va a e4.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "e3"
              ]
            }
          ]
        },
        {
          "san": "Kf4 Kc4",
          "di": "Tu rey va a f4. El rey rival va a c4.",
          "hacer": [
            {
              "flecha": [
                "e3",
                "f4"
              ]
            }
          ]
        },
        {
          "san": "Ke3",
          "di": "Tu rey va a e3. Es la única que salva. Que tu rey nunca salga del cuadrado del peón.",
          "hacer": [
            {
              "flecha": [
                "f4",
                "e3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f50-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/5k2/8/4Kp2/8/1p1b4/8/2B5 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
