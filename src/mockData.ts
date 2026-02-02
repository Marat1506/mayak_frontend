import { Question } from './types/Question';

export const mockQuestion: Question = {
  id: "q1",
  stem: {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Найдите значение выражения: '
          },
          {
            type: 'math_inline',
            attrs: {
              latex: '\\frac{2x + 3}{x - 1}'
            }
          },
          {
            type: 'text',
            text: ' при '
          },
          {
            type: 'math_inline',
            attrs: {
              latex: 'x = 5'
            }
          }
        ]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Это очень длинный текст задачи, который демонстрирует работу с длинным контентом. Здесь может быть много дополнительной информации, условий, пояснений и других важных деталей, которые необходимы для решения задачи. Текст может содержать формулы, пояснения к рисункам, дополнительные условия и ограничения.'
          }
        ]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Дополнительные условия: функция должна быть определена на всей области определения, исключая точки разрыва. При решении необходимо учитывать ограничения на переменную x, а также проверить полученный результат подстановкой.'
          }
        ]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Важно помнить о правилах работы с алгебраическими дробями: при упрощении выражений нужно выносить общие множители, приводить к общему знаменателю и сокращать дроби. Также следует проверять область определения функции.'
          }
        ]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'При вычислении значений выражений с переменными всегда подставляйте значения аккуратно, соблюдая порядок операций: сначала выполняются операции в скобках, затем умножение и деление, потом сложение и вычитание.'
          }
        ]
      }
    ]
  },
  options: [
    {
      id: "a",
      content: {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'math_inline',
                attrs: {
                  latex: '\\frac{13}{4}'
                }
              }
            ]
          }
        ]
      }
    },
    {
      id: "b",
      content: {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'math_inline',
                attrs: {
                  latex: '\\frac{11}{4}'
                }
              }
            ]
          }
        ]
      }
    },
    {
      id: "c",
      content: {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: '3'
              }
            ]
          }
        ]
      }
    },
    {
      id: "d",
      content: {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: '2'
              }
            ]
          }
        ]
      }
    }
  ],
  correctAnswer: "a",
  explanation: {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Подставляем '
          },
          {
            type: 'math_inline',
            attrs: {
              latex: 'x = 5'
            }
          },
          {
            type: 'text',
            text: ' в выражение:'
          }
        ]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'math_block',
            attrs: {
              latex: '\\frac{2 \\cdot 5 + 3}{5 - 1} = \\frac{10 + 3}{4} = \\frac{13}{4}'
            }
          }
        ]
      }
    ]
  }
};

export const mockQuestionWithoutExplanation: Question = {
  id: "q2",
  stem: {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Какой результат даст выражение 2 + 2?'
          }
        ]
      }
    ]
  },
  options: [
    {
      id: "a",
      content: {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [{ type: 'text', text: '3' }]
          }
        ]
      }
    },
    {
      id: "b",
      content: {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [{ type: 'text', text: '4' }]
          }
        ]
      }
    }
  ],
  correctAnswer: "b"
};

export const mockQuestionWithKaTeXError: Question = {
  id: "q3",
  stem: {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Формула с ошибкой: '
          },
          {
            type: 'math_inline',
            attrs: {
              latex: '\\invalid{syntax}'
            }
          }
        ]
      }
    ]
  },
  options: [
    {
      id: "a",
      content: {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [{ type: 'text', text: 'Вариант A' }]
          }
        ]
      }
    }
  ],
  correctAnswer: "a"
};