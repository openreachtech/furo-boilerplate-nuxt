import {
  createApp,
} from 'vue'

import {
  routeLocationKey,
  START_LOCATION,
} from 'vue-router'

describe('useRedirect', () => {
  describe('redirectTo()', () => {
    const navigationStub = {
      navigateTo: async () => {},
    }

    beforeAll(() => {
      jest.unstable_mockModule('nuxt/app', () => ({
        navigateTo: (...args) => navigationStub.navigateTo(...args),
      }))
    })

    describe('should navigate to a local query path or the default path', () => {
      const defaultPath = '/home'
      const cases = [
        {
          override: '/notes?sort=recent#summary',
          expected: '/notes?sort=recent#summary',
        },
        {
          override: '/',
          expected: '/',
        },
        {
          override: '/files/a%2Fb?filter=folder\\file',
          expected: '/files/a%2Fb?filter=folder\\file',
        },
        {
          override: [
            '/notes',
            '/settings',
          ],
          expected: '/notes',
        },
        {
          override: 'https://example.invalid/notes',
          expected: '/home',
        },
        {
          override: '//example.invalid/notes',
          expected: '/home',
        },
        {
          override: '/\\example.invalid/notes',
          expected: '/home',
        },
        {
          override: '/\t/example.invalid/notes',
          expected: '/home',
        },
        {
          override: 'notes',
          expected: '/home',
        },
        {
          override: 42,
          expected: '/home',
        },
        {
          override: '',
          expected: '/home',
        },
        {
          override: null,
          expected: '/home',
        },
        {
          override: [],
          expected: '/home',
        },
        {
          override: [
            '',
            '/notes',
          ],
          expected: '/home',
        },
        {
          override: [
            '//example.invalid/notes',
            '/notes',
          ],
          expected: '/home',
        },
      ]

      test.each(cases)('redirect query: $override', async ({ override, expected }) => {
        const navigateToSpy = jest.spyOn(navigationStub, 'navigateTo')
        const {
          default: useRedirect,
        } = await import('~/composables/useRedirect.js')

        const app = createApp({})
        app.provide(routeLocationKey, {
          ...START_LOCATION,
          query: {
            redirect: override,
          },
        })
        const redirect = app.runWithContext(() => useRedirect({
          defaultPath,
        }))

        await redirect.redirectTo()

        expect(navigateToSpy)
          .toHaveBeenCalledTimes(1)
        expect(navigateToSpy)
          .toHaveBeenCalledWith(expected)
      })
    })
  })
})
