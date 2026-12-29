// Final 19: Cuidado con el truco del ahogado. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f19",
  "numero": 19,
  "titulo": "Cuidado con el truco del ahogado",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Cuidado con el truco del ahogado",
      "texto": "La dama no siempre gana: hay trampas que se repiten mucho.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/8/3K4/8/4Q3/2p5/1k6 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Su peón en c2 está a un paso: tu dama vigila c1.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e3",
                "c1"
              ]
            },
            {
              "marcar": [
                "c1"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "La trampa: si su rey va a a1 y comes el peón, puede quedar ahogado.",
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
                "c2"
              ],
              "tipo": "objetivo"
            }
          ]
        },
        {
          "di": "Antes de comer, cuenta si al rival le queda alguna jugada.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "a1",
                "a2",
                "b2",
                "b1"
              ],
              "tipo": "zona"
            }
          ]
        },
        {
          "di": "Recuerda: antes de cada jaque, mira si el rival queda ahogado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "e3",
                "b3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f19-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/8/8/3K4/8/4Q3/2p5/1k6 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "c1"
          ]
        },
        "solucion": [
          "c1"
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
      "id": "f19-linea",
      "titulo": "Juega el método",
      "cabecera": "Final de estudio",
      "fen": "8/8/8/3K4/8/4Q3/2p5/1k6 w - - 0 1",
      "lado": "w",
      "intro": "Mira cómo se defiende. Después te toca repetirlo de memoria.",
      "pasos": [
        {
          "san": "Qb3+ Ka1",
          "di": "Tu dama va a b3 y da jaque. El rey rival va a a1.",
          "hacer": [
            {
              "flecha": [
                "e3",
                "b3"
              ]
            }
          ]
        },
        {
          "san": "Qe3 Kb1",
          "di": "Tu dama va a e3. El rey rival va a b1.",
          "hacer": [
            {
              "flecha": [
                "b3",
                "e3"
              ]
            }
          ]
        },
        {
          "san": "Qe4 Kb2",
          "di": "Tu dama va a e4. El rey rival va a b2.",
          "hacer": [
            {
              "flecha": [
                "e3",
                "e4"
              ]
            }
          ]
        },
        {
          "san": "Qe2 Ka1",
          "di": "Tu dama va a e2. El rey rival va a a1.",
          "hacer": [
            {
              "flecha": [
                "e4",
                "e2"
              ]
            }
          ]
        },
        {
          "san": "Kc4 c1=Q+",
          "di": "Tu rey va a c4. El peón rival corona en c1 y da jaque.",
          "hacer": [
            {
              "flecha": [
                "d5",
                "c4"
              ]
            }
          ]
        },
        {
          "san": "Kb3 Qb1+",
          "di": "Tu rey va a b3. La dama rival va a b1 y da jaque. Antes de cada jaque, mira si el rival queda ahogado.",
          "hacer": [
            {
              "flecha": [
                "c4",
                "b3"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "partida",
      "id": "f19-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/8/3K4/8/4Q3/2p5/1k6 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
