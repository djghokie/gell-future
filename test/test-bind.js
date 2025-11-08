import assert from 'node:assert';

import State from 'gell-state';

import { bind } from "../util.js";

describe('future bind', function() {
	let $future, _state;
	
	function* future() {
		yield _state;

		// NOTE: see bind()
		// yield this.message;

		yield 'test';
	}

	describe('contract', function() {
		it('fails if iterator is undefined', function() {
			assert.throws(z => bind());
		});
	
		it('fails if state not yielded', function() {
			assert.throws(z => bind(future()));
		});
	
		it('fails if future immediately completes', function() {
			function* invalid() { return new State() }
	
			assert.throws(z => bind(invalid()));
		});
	})

	describe('negative cases', function() {
		beforeEach(function() {
			$future = future();

			_state = new State();
		});

		it('fails if target is undefined',function() {
			assert.throws(z => bind($future));
		});
	})

	describe('simple future', function() {
		let target;

		beforeEach(function() {
			$future = future();

			_state = new State();
			_state.set('gello', 'world');

			target = {}
		});

		it('returns bound future', function() {
			let [bound, _future] = bind($future, target, 'foo');
	
			assert(bound);
			assert.strictEqual(bound(), 'test');
		});
	
		it('handled arguments correctly');
	
		it('returns state', function() {
			let [bound, _future] = bind($future, target, 'foo');
	
			assert(_future);
			assert(_future.get('gello'), 'world');
		});
	
		it('binds lifted future to target', function() {
			bind($future, target, 'foo');
	
			assert.strictEqual(target.foo(), 'test');
		})

		// see note in bind()
		it.skip('binds this to lifted future', function() {
			target.message = 'gello world'

			bind($future, target, 'foo');
	
			assert.strictEqual(target.foo(), 'gello world');
		})

		it('derives bound function name from state', function() {
			_state.set('name', 'message');

			bind($future, target);
	
			assert.strictEqual(target.message(), 'test');
		})
	});

})
