// Final 4: Peón de torre: al rincón. Posición clásica de la teoría de finales (tomada de una colección PGN de estudio),
// con blancas al turno. Las jugadas están comprobadas jugada a jugada con la tabla de finales de Lichess. Textos originales (CC BY 4.0).
export default {
  "id": "f04",
  "numero": 4,
  "titulo": "Peón de torre: al rincón",
  "diapositivas": [
    {
      "tipo": "portada",
      "titulo": "Peón de torre: al rincón",
      "texto": "Contra un peón de la orilla, el rey defensor se salva en el rincón.",
      "estado": "contento"
    },
    {
      "tipo": "explicacion",
      "fen": "8/8/8/8/8/6kp/8/6K1 w - - 0 1",
      "modo": "suelta",
      "pasos": [
        {
          "di": "Tú juegas con blancas. Con buen juego de los dos, son tablas.",
          "hacer": []
        },
        {
          "di": "Tu refugio es el rincón h1, justo delante de su peón.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "marcar": [
                "h1"
              ],
              "tipo": "objetivo"
            },
            {
              "flecha": [
                "h3",
                "h1"
              ]
            }
          ]
        },
        {
          "di": "Ve a la esquina y espera a que el peón avance.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "g1",
                "h1"
              ]
            },
            {
              "mover": [
                "h3",
                "h2"
              ]
            }
          ]
        },
        {
          "di": "No tienes ninguna jugada y no estás en jaque: ahogado, ¡tablas!",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "mover": [
                "g1",
                "h1"
              ]
            },
            {
              "mover": [
                "h3",
                "h2"
              ]
            },
            {
              "marcar": [
                "g1",
                "g2"
              ],
              "tipo": "x"
            }
          ]
        },
        {
          "di": "Recuerda: métete en el rincón y no salgas de ahí: acaba en ahogado.",
          "hacer": [
            {
              "limpiar": true
            },
            {
              "reiniciar": true
            },
            {
              "flecha": [
                "g1",
                "h1"
              ]
            }
          ]
        }
      ]
    },
    {
      "tipo": "tuTurno",
      "ejercicio": {
        "id": "f04-e1",
        "tipo": "toca",
        "modo": "ajedrez",
        "fen": "8/8/8/8/8/6kp/8/6K1 w - - 0 1",
        "objetivo": "toca",
        "acepta": {
          "lista": [
            "h1"
          ]
        },
        "solucion": [
          "h1"
        ],
        "enunciado": "Toca la casilla donde quiere coronar el peón más avanzado.",
        "explicacion": "Esa es la casilla que hay que alcanzar o vigilar.",
        "pistas": {
          "toca-otra": "Mira bien el tablero y prueba otra casilla."
        }
      }
    },
    {
      "tipo": "partida",
      "id": "f04-partida",
      "texto": "Ahora tú: aguanta las tablas.",
      "niveles": [
        "dificil"
      ],
      "fen": "8/8/8/8/8/6kp/8/6K1 w - - 0 1",
      "meta": "tablas",
      "jugadas": 20
    },
    {
      "tipo": "premio",
      "texto": "¡Ya conoces este final!"
    }
  ]
};
