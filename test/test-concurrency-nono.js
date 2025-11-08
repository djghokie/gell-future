import assert from 'node:assert';

import State from 'gell-state';

import init from "../future.js";

describe('incorrect', function() {
	function* badFuture() {
		let arg = yield new State();
	
		// this function runs in the future, after arg has been changed by the loop
		async function doAsync() {
			return new Promise(resolve => {
				setTimeout(z => {
					// console.debug('######', arg);
					resolve();
				}, 100);
			})
		}
	
		while (true) arg = yield doAsync();
	}
	
	it('does not use correct value of arg', async function() {
		let [$badFuture] = init(badFuture());

		let all = [];
		for (let i = 0; i < 10; i++) {
			all.push($badFuture.next(i).value);
		}

		return Promise.all(all);
	})
})

describe('correct', function() {
	function* goodFuture() {
		let arg = yield new State();
	
		// pass in iterator arg into async function
		async function doAsync(val) {
			return new Promise(resolve => {
				setTimeout(z => {
					// console.debug('######', val);
					resolve();
				}, 100);
			})
		}
	
		while (true) arg = yield doAsync(arg);
	}
	
	it('does not use correct value of arg', async function() {
		let [$goodFuture] = init(goodFuture());

		let all = [];
		for (let i = 0; i < 10; i++) {
			all.push($goodFuture.next(i).value);
		}

		return Promise.all(all);
	})
})