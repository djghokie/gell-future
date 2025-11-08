import assert from 'node:assert';

import init from "../future.js";

import { collector } from "../ut.js";

describe('future unit test utilities', function() {
	describe('collector', function() {
		it('can be initialized', function() {
			let [$collector] = init(collector());

			assert(typeof $collector.next === 'function');
		})
	})
})
;