'use strict';

const assert = require('assert');

const { _subModelName } = require('../lib/util');

describe('_subModelName', function () {
  function subModelName(name) {
    return _subModelName(name, {}, {});
  }

  it('should prefix nested request to avoid shadowing gateway Request', function () {
    // A field named `Request` used to generate `static class Request` inside
    // `*Request`, shadowing the on-demand imported gateway Request and breaking
    // `extends Request.Builder<...>`.
    assert.deepStrictEqual(
      subModelName('BatchUpdateRulesEnableRequest.request'),
      'BatchUpdateRulesEnableRequestRequest');
  });

  it('should prefix nested response to avoid shadowing gateway Response', function () {
    assert.deepStrictEqual(
      subModelName('ListCateContentResponseBody.response'),
      'ListCateContentResponseBodyResponse');
  });

  it('should prefix nested request nested deeper than one level', function () {
    assert.deepStrictEqual(
      subModelName('BatchUpdateRulesEnableRequest.rules.request'),
      'RulesRequest');
  });

  it('should keep names that do not collide with the gateway models', function () {
    assert.deepStrictEqual(subModelName('BatchUpdateRulesEnableRequest.rules'), 'Rules');
    assert.deepStrictEqual(subModelName('SelectObjectRequest.inputSerialization'), 'InputSerialization');
  });

  it('should reuse the resolved name for the same path', function () {
    const conflictModelNameMap = {};
    const allModleNameMap = {};
    const first = _subModelName('BatchUpdateRulesEnableRequest.request', conflictModelNameMap, allModleNameMap);
    const second = _subModelName('BatchUpdateRulesEnableRequest.request', conflictModelNameMap, allModleNameMap);
    assert.deepStrictEqual(first, 'BatchUpdateRulesEnableRequestRequest');
    assert.deepStrictEqual(second, first);
  });

  it('should return empty string when name is empty', function () {
    assert.deepStrictEqual(subModelName(''), '');
  });
});
