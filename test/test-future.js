import assert from 'node:assert';

import State from 'gell-state';

import init from '../future.js';

describe('future init', function() {
	let _state;
	
	function* future() {
		yield _state;

		yield 'test'
	}

	it('fails if iterator is undefined', function() {
		assert.throws(z => init());
	});

	it('fails if state not yielded', function() {
		assert.throws(z => init(future()));
	});

	it('fails if future immediately completes', function() {
		function* invalid() { return new State() }

		assert.throws(z => init(invalid()));
	});

	it('returns initialized iterator', function() {
		_state = new State();

		let [$future, _future] = init(future());

		assert($future);
		assert.strictEqual($future.next().value, 'test');
	});

	it('returns state', function() {
		_state = new State();
		_state.set('gello', 'world');

		let [$future, _future] = init(future());

		assert(_future);
		assert(_future.get('gello'), 'world');
	});
})
