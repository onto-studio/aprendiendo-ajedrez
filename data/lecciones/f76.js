// Final 76: Vancura contra dos peones. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f76",
  "numero": 76,
  "titulo": "Vancura contra dos peones",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Vancura contra dos peones",
      "texto": "La misma idea de Vancura sirve contra peones de torre en los dos lados.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "4R3/8/6k1/p6p/8/8/6K1/r7 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Torre a e5: ataca el peón a desde el costado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e8",
                "e5"
              ]
            },
            {
              "marcar": "linea:a5-e5",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Si el peón avanza, la torre lo sigue de lado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e8",
                "e5"
              ]
            },
            {
              "mover": [
                "a5",
                "a4"
              ]
            },
            {
              "mover": [
                "e5",
                "e4"
              ]
            },
            {
              "marcar": "linea:a4-e4",
              "tipo": "luz"
            }
          ]
        },
        {
          "di": "Con la torre rival atada a su peón, son tablas.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "e8",
                "e5"
              ]
            },
            {
              "mover": [
                "a5",
                "a4"
              ]
            },
            {
              "mover": [
                "e5",
                "e4"
              ]
            },
            {
              "mover": [
                "g6",
                "f6"
              ]
            },
            {
              "mover": [
                "e4",
                "h4"
              ]
            },
            {
              "flecha": [
                "h4",
                "h5"
              ]
            }
          ]
        },
        {
          "di": "Recuerda: encuentra la jugada exacta de la torre.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e8",
                "e5"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f76-e1",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "4R3/8/6k1/p6p/8/8/6K1/r7 w - - 0 1",
        "objetivo": "llega",
        "pieza": "e8",
        "destino": "e5",
        "solucion": [
          "e8e5"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a e5.",
        "pistas": {
          "no-cumple-objetivo": "Encuentra la jugada exacta de la torre.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f76-e2",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/6k1/4R2p/p7/8/6K1/r7 w - - 0 2",
        "objetivo": "llega",
        "pieza": "e5",
        "destino": "e4",
        "solucion": [
          "e5e4"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a e4.",
        "pistas": {
          "no-cumple-objetivo": "Encuentra la jugada exacta de la torre.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f76-e3",
        "tipo": "mueve",
        "modo": "ajedrez",
        "fen": "8/8/8/7p/1k6/p4R2/7K/r7 w - - 10 10",
        "objetivo": "llega",
        "pieza": "f3",
        "destino": "f4",
        "solucion": [
          "f3f4"
        ],
        "enunciado": "Solo una jugada salva las tablas. ¡Encuéntrala!",
        "explicacion": "Tu torre va a f4 y da jaque.",
        "pistas": {
          "no-cumple-objetivo": "Encuentra la jugada exacta de la torre.",
          "pieza-no-corresponde": "Prueba con otra pieza."
        }
      }
    },
    {
      "tipo": "linea",
      "id": "f76-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "4R3/8/6k1/p6p/8/8/6K1/r7 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Re5 a4",
          "di": "Tu torre va a e5. Es la única que salva. El peón rival va a a4.",
          "hacer": [
            {
              "flecha": [
                "e8",
                "e5"
              ]
            }
          ]
        },
        {
          "san": "Re4 Kf6",
          "di": "Tu torre va a e4. Es la única que salva. El rey rival va a f6.",
          "hacer": [
            {
              "flecha": [
                "e5",
                "e4"
              ]
            }
          ]
        },
        {
          "san": "Rh4 Kg6",
          "di": "Tu torre va a h4. El rey rival va a g6.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "h4"
              ]
            }
          ]
        },
        {
          "san": "Rc4 a3",
          "di": "Tu torre va a c4. El peón rival va a a3.",
          "hacer": [
            {
              "flecha": [
                "h4",
                "c4"
              ]
            }
          ]
        },
        {
          "san": "Rc3 Kf5",
          "di": "Tu torre va a c3. El rey rival va a f5.",
          "hacer": [
            {
              "flecha": [
                "c4",
                "c3"
              ]
            }
          ]
        },
        {
          "san": "Kh2 Ke4",
          "di": "Tu rey va a h2. El rey rival va a e4.",
          "hacer": [
            {
              "flecha": [
                "g2",
                "h2"
              ]
            }
          ]
        },
        {
          "san": "Rb3 Kd4",
          "di": "Tu torre va a b3. El rey rival va a d4.",
          "hacer": [
            {
              "flecha": [
                "c3",
                "b3"
              ]
            }
          ]
        },
        {
          "san": "Rg3 Kc4",
          "di": "Tu torre va a g3. El rey rival va a c4.",
          "hacer": [
            {
              "flecha": [
                "b3",
                "g3"
              ]
            }
          ]
        },
        {
          "san": "Rf3 Kb4",
          "di": "Tu torre va a f3. El rey rival va a b4.",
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
          "san": "Rf4+ Kb3",
          "di": "Tu torre va a f4 y da jaque. Es la única que salva. El rey rival va a b3. Encuentra la jugada exacta de la torre.",
          "hacer": [
            {
              "flecha": [
                "f3",
                "f4"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f76-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "4R3/8/6k1/p6p/8/8/6K1/r7 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
