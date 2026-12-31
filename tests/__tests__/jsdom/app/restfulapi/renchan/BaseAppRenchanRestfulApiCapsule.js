import {
  BaseRenchanRestfulApiCapsule,
} from '@openreachtech/furo'

import BaseAppRenchanRestfulApiCapsule from '~/app/restfulapi/renchan/BaseAppRenchanRestfulApiCapsule.js'

describe('BaseAppRenchanRestfulApiCapsule', () => {
  describe('inheritance', () => {
    test('should be a subclass of BaseRenchanRestfulApiCapsule', () => {
      const actual = BaseAppRenchanRestfulApiCapsule.prototype

      expect(actual)
        .toBeInstanceOf(BaseRenchanRestfulApiCapsule)
    })
  })
})
