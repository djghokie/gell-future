import assert from 'node:assert';

import future from './future.js';

export function lift($future) {
	const [$initialized, _future] = future($future);

	// TODO: this lifted function could do some other things too, including timeouts, etc
	const lifted = args => {
		return $initialized.next(args).value;
	}

	// TODO: return conf and events as well
	return [lifted, _future];
}

export function bind($future, target, name) {
	assert(target, 'must supply target to bind future to');

	let initialized = lift($future);

	/**
	 * NOTE: this would bind the target to the lifted function (as "this") but that doesn't really
	 * do anything; the thought was to bind the generator to the target; this may be possible, but
	 * i think it would require the generator to be passed in; something like
	 * 
	 * 		future.bind(target)(args);
	 * 
	 * unclear if this is even useful
	 */
	// target[name] = lifted.bind(target);

	let boundName = name || initialized[1].snapshot().name;

	assert(boundName, 'name of target function is required (as bind arg or through future state)');
	
	target[boundName] = initialized[0];

	return initialized;
}
