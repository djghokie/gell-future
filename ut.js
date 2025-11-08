// import _ from 'lodash';
import State from 'gell-state';

/**
 * Event collector; allows for testing logic that delegates to a generator
 * 
 * WIP
 * 	- this could potentially move to sequence/event/stream directory
 */
export function* collector(toYield) {
	let s = new State();
	s.set('count', 0);
	s.set('events', []);

	let event = yield s;

	while (true) {
		s.get('events').push(event);
		s.set('lastEvent', event);
		s.set('count', s.get('count') + 1);

		event = yield toYield;
	}
}
