import assert from 'node:assert';

/**
 * Initializes a future
 * 
 * By contract, a future must initially yield an object that can hae the following properties
 * 	- state: State
 * 	- conf: Configuration
 * 	- events: EventEmitter
 * 
 * Returns an array that can be destructured as follows: [$future, _future, conf, events]
 * 
 * VERSION <= 1.11.0
 * 
 * Prior versions allowed for only State to be initially yields.  This is still supported
 * 
 * @param {*} $future 
 * @returns 
 */
export default function init($future) {
	assert($future, 'future iterator is required');
	assert($future.next, 'argument is required to be an iterator');

	let initialization = $future.next();

	assert(initialization.value, 'by contract, future must yield initialization');

	let _future, conf, events;
	if (initialization.value.snapshot) {
		_future = initialization.value;
	} else {
		_future = initialization.value.state;
		conf = initialization.value.conf;
		events = initialization.value.events;
	}

	assert(_future && _future.snapshot, 'by contract, future must yield state when initialized');

	assert(!initialization.done, 'by contract, future can not be done after initialization');

	return [$future, _future, conf, events];
}
