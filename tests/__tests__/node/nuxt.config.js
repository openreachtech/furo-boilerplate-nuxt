import nuxtConfig from '../../../nuxt.config.js'

describe('nuxt.config', () => {
  describe('default export', () => {
    describe('should pass only allowlisted keys into runtimeConfig.public', () => {
      test('with values loaded from .furo-env.test', () => {
        const expected = {
          ENDPOINT_URL: 'http://localhost:3900/graphql-stub',
          WEBSOCKET_URL: undefined,
          RENCHAN_RESTFUL_API_BASE_URL: 'http://localhost:8001',
        }

        expect(nuxtConfig.runtimeConfig.public)
          .toStrictEqual(expected)
      })
    })

    describe('should exclude keys outside the allowlist from runtimeConfig.public', () => {
      test('without TEST_MESSAGE', () => {
        expect(nuxtConfig.runtimeConfig.public)
          .not
          .toHaveProperty('TEST_MESSAGE')
      })
    })

    describe('should keep every furo-env key on server runtimeConfig', () => {
      const cases = [
        {
          input: {
            key: 'ENDPOINT_URL',
          },
          expected: 'http://localhost:3900/graphql-stub',
        },
        {
          input: {
            key: 'TEST_MESSAGE',
          },
          expected: 'I am .furo-env.test',
        },
        {
          input: {
            key: 'RENCHAN_RESTFUL_API_BASE_URL',
          },
          expected: 'http://localhost:8001',
        },
      ]

      test.each(cases)('key: $input.key', ({ input, expected }) => {
        expect(nuxtConfig.runtimeConfig)
          .toHaveProperty(input.key, expected)
      })
    })
  })
})
