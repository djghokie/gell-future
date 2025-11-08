import assert from 'node:assert';

import State from 'gell-state';

import { lift } from "../util.js";

describe('future lift', function() {
	let _state;
	
	function* future() {
		yield _state;

		yield 'test'
	}

	it('fails if iterator is undefined', function() {
		assert.throws(z => lift());
	});

	it('fails if state not yielded', function() {
		assert.throws(z => lift(future()));
	});

	it('fails if future immediately completes', function() {
		function* invalid() { return new State() }

		assert.throws(z => lift(invalid()));
	});

	it('returns lifted future', function() {
		_state = new State();

		let [lifted, _future] = lift(future());

		assert(lifted);
		assert.strictEqual(lifted(), 'test');
	});

	it('handled arguments correctly');

	it('returns state', function() {
		_state = new State();
		_state.set('gello', 'world');

		let [lifted, _future] = lift(future());

		assert(_future);
		assert(_future.get('gello'), 'world');
	});
})
